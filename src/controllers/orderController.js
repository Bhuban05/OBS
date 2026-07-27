const { Order, OrderItem, Book, User, KhaltiPayment } = require('../models/associations');
const { sequelize } = require('../config/database');

const generateOrderNumber = () => {
  return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6).toUpperCase();
};

const createOrder = async (req, res) => {
  const transaction = await sequelize.transaction();
  
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice
    } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    // Check stock availability
    for (const item of orderItems) {
      const book = await Book.findByPk(item.book, { transaction });
      if (!book || book.stock < item.quantity) {
        await transaction.rollback();
        return res.status(400).json({ 
          message: `Insufficient stock for book: ${book?.title || 'Unknown'}`
        });
      }
    }

    const orderNumber = generateOrderNumber();
    
    const order = await Order.create({
      user_id: req.user.id,
      order_number: orderNumber,
      shipping_street: shippingAddress.street,
      shipping_city: shippingAddress.city,
      shipping_state: shippingAddress.state,
      shipping_zip: shippingAddress.zipCode,
      shipping_country: shippingAddress.country,
      payment_method: paymentMethod,
      items_price: itemsPrice,
      tax_price: taxPrice,
      shipping_price: shippingPrice,
      total_price: totalPrice
    }, { transaction });

    // Create order items and update stock
    for (const item of orderItems) {
      await OrderItem.create({
        order_id: order.id,
        book_id: item.book,
        title: item.title,
        quantity: item.quantity,
        price: item.price
      }, { transaction });
      
      await Book.update(
        { stock: sequelize.literal(`stock - ${item.quantity}`) },
        { where: { id: item.book }, transaction }
      );
    }

    await transaction.commit();
    
    const completeOrder = await Order.findByPk(order.id, {
      include: [OrderItem, KhaltiPayment]
    });
    
    res.status(201).json(completeOrder);
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({ message: error.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        { model: OrderItem },
        { model: User, attributes: ['id', 'name', 'email'] },
        KhaltiPayment,
      ]
    });
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    if (order.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { user_id: req.user.id },
      include: [OrderItem, KhaltiPayment],
      order: [['created_at', 'DESC']]
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        { model: OrderItem },
        { model: User, attributes: ['id', 'name', 'email'] },
        KhaltiPayment,
      ],
      order: [['created_at', 'DESC']]
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderToPaid = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    await order.update({
      is_paid: true,
      paid_at: new Date()
    });
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByPk(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    const updateData = { status };
    
    if (status === 'delivered') {
      updateData.is_delivered = true;
      updateData.delivered_at = new Date();
    }
    
    await order.update(updateData);
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getOrderById,
  getMyOrders,
  getAllOrders,
  updateOrderToPaid,
  updateOrderStatus
};
const axios = require('axios');
const { Order, KhaltiPayment } = require('../models/associations');

const khaltiApi = axios.create({
  baseURL: process.env.KHALTI_BASE_URL,
  headers: {
    Authorization: `Key ${process.env.KHALTI_SECRET_KEY}`,
    'Content-Type': 'application/json',
  },
});

const initiatePayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findByPk(orderId, {
      include: ['KhaltiPayment'],
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    if (order.user_id !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const amountPaisa = Math.round(parseFloat(order.total_price) * 100);

    const payload = {
      return_url: process.env.KHALTI_RETURN_URL,
      website_url: process.env.KHALTI_WEBSITE_URL,
      amount: amountPaisa,
      purchase_order_id: order.order_number,
      purchase_order_name: `Order ${order.order_number}`,
      customer_info: {
        name: req.user.name,
        email: req.user.email,
      },
    };

    const response = await khaltiApi.post('/epayment/initiate/', payload);

    const { pidx, payment_url, expires_at, expires_in } = response.data;

    // Upsert KhaltiPayment record
    await KhaltiPayment.upsert({
      order_id: order.id,
      pidx,
      payment_url,
      expires_at: expires_at ? new Date(expires_at) : null,
      status: 'Initiated',
    });

    await order.update({ payment_method: 'Khalti' });

    res.json({
      pidx,
      payment_url,
      expires_at,
      expires_in,
    });
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json(error.response.data);
    }
    res.status(500).json({ message: error.message });
  }
};

const paymentCallback = async (req, res) => {
  try {
    const {
      pidx,
      status,
      transaction_id,
      total_amount,
      mobile,
      purchase_order_id,
      tidx,
    } = req.query;

    const order = await Order.findOne({
      where: { order_number: purchase_order_id },
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Update KhaltiPayment record
    const khaltiData = {
      pidx,
      transaction_id: transaction_id || tidx,
      mobile,
      status,
      total_amount: total_amount ? parseInt(total_amount) : null,
    };

    if (status === 'Completed') {
      const lookupResponse = await khaltiApi.post('/epayment/lookup/', { pidx });
      const lookup = lookupResponse.data;

      khaltiData.transaction_id = lookup.transaction_id;
      khaltiData.status = lookup.status;
      khaltiData.status_code = lookup.status_code;
      khaltiData.total_amount = lookup.total_amount;
      khaltiData.fee = lookup.fee;
      khaltiData.refunded = lookup.refunded;
      khaltiData.paid_at = new Date();

      if (lookup.status === 'Completed') {
        await order.update({
          is_paid: true,
          paid_at: new Date(),
        });
      }
    }

    await KhaltiPayment.upsert({ order_id: order.id, ...khaltiData });

    res.redirect(
      `${process.env.FRONTEND_URL}/order-success/${order.id}?status=${status}`
    );
  } catch (error) {
    console.error('Khalti callback error:', error.message);
    const orderId = req.query.purchase_order_id;
    res.redirect(
      `${process.env.FRONTEND_URL}/order-success/${orderId || ''}?status=error`
    );
  }
};

const verifyPayment = async (req, res) => {
  try {
    const { pidx } = req.body;

    if (!pidx) {
      return res.status(400).json({ message: 'pidx is required' });
    }

    const response = await khaltiApi.post('/epayment/lookup/', { pidx });

    const lookup = response.data;

    if (lookup.status === 'Completed') {
      const payment = await KhaltiPayment.findOne({ where: { pidx } });
      if (payment) {
        const order = await Order.findByPk(payment.order_id);
        if (order && !order.is_paid) {
          await order.update({
            is_paid: true,
            paid_at: new Date(),
          });
        }
        await payment.update({
          status: lookup.status,
          status_code: lookup.status_code,
          transaction_id: lookup.transaction_id,
          total_amount: lookup.total_amount,
          fee: lookup.fee,
          refunded: lookup.refunded,
          paid_at: new Date(),
        });
      }
    }

    res.json(lookup);
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json(error.response.data);
    }
    res.status(500).json({ message: error.message });
  }
};

module.exports = { initiatePayment, paymentCallback, verifyPayment };

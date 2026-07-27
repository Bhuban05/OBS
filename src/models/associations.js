const User = require('./User');
const Book = require('./Book');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const Review = require('./Review');
const KhaltiPayment = require('./KhaltiPayment');

// User - Order associations
User.hasMany(Order, { foreignKey: 'user_id' });
Order.belongsTo(User, { foreignKey: 'user_id' });

// Order - OrderItem associations
Order.hasMany(OrderItem, { foreignKey: 'order_id' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id' });

// Book - OrderItem associations
Book.hasMany(OrderItem, { foreignKey: 'book_id' });
OrderItem.belongsTo(Book, { foreignKey: 'book_id' });

// Book - Review associations
Book.hasMany(Review, { foreignKey: 'book_id' });
Review.belongsTo(Book, { foreignKey: 'book_id' });

// User - Review associations
User.hasMany(Review, { foreignKey: 'user_id' });
Review.belongsTo(User, { foreignKey: 'user_id' });

// Order - KhaltiPayment associations
Order.hasOne(KhaltiPayment, { foreignKey: 'order_id' });
KhaltiPayment.belongsTo(Order, { foreignKey: 'order_id' });

module.exports = { User, Book, Order, OrderItem, Review, KhaltiPayment };
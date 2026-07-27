const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  order_number: {
    type: DataTypes.STRING(50),
    unique: true,
    allowNull: false
  },
  shipping_street: DataTypes.STRING(255),
  shipping_city: DataTypes.STRING(100),
  shipping_state: DataTypes.STRING(100),
  shipping_zip: DataTypes.STRING(20),
  shipping_country: DataTypes.STRING(100),
  payment_method: {
    type: DataTypes.STRING(50),
    defaultValue: 'Cash on Delivery'
  },
  items_price: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  tax_price: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  shipping_price: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  total_price: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  is_paid: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  paid_at: DataTypes.DATE,
  status: {
    type: DataTypes.ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled'),
    defaultValue: 'pending'
  },
  is_delivered: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  delivered_at: DataTypes.DATE
}, {
  tableName: 'orders',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Order;
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const KhaltiPayment = sequelize.define('KhaltiPayment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  order_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  pidx: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  payment_url: {
    type: DataTypes.STRING(500),
    allowNull: true,
  },
  transaction_id: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  mobile: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  status: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },
  status_code: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  total_amount: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  fee: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  refunded: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  expires_at: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  paid_at: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  tableName: 'khalti_payments',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = KhaltiPayment;

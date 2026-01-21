const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Order', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    totalAmount: { type: DataTypes.DECIMAL(10,2), allowNull: false },
    status: { type: DataTypes.ENUM('pending','paid','shipped','cancelled'), defaultValue: 'pending' },
    shippingAddress: { type: DataTypes.JSON }
  }, { tableName: 'orders' });
};

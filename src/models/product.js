const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Product', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    author: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    pricePerKg: { type: DataTypes.DECIMAL(10,2), allowNull: false },
    stockKg: { type: DataTypes.DECIMAL(10,2), defaultValue: 0 },
    imageUrl: { type: DataTypes.STRING }
  }, {
    tableName: 'products'
  });
};

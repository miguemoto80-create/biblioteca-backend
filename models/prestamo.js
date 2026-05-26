'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Prestamo extends Model {
    static associate(models) {
      Prestamo.belongsTo(models.Libro, { foreignKey: 'libro_id', as: 'libro' });
      Prestamo.belongsTo(models.Usuario, { foreignKey: 'usuario_id', as: 'usuario' });
    }
  }
  Prestamo.init({
    libro_id: { type: DataTypes.INTEGER, allowNull: false },
    usuario_id: { type: DataTypes.INTEGER, allowNull: false },
    fecha_prestamo: { type: DataTypes.DATE, allowNull: false },
    fecha_dev_esp: { type: DataTypes.DATE, allowNull: false },
    fecha_dev_real: { type: DataTypes.DATE, allowNull: true }
  }, {
    sequelize,
    modelName: 'Prestamo',
    tableName: 'Prestamos'
  });
  return Prestamo;
};
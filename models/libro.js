'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Libro extends Model {
    static associate(models) {
      Libro.belongsToMany(models.Autor, {
        through: 'LibroAutores',
        foreignKey: 'libro_id',
        otherKey: 'autor_id',
        as: 'autores'
      });
      Libro.hasMany(models.Prestamo, {
        foreignKey: 'libro_id',
        as: 'prestamos'
      });
    }
  }
  Libro.init({
    titulo: { type: DataTypes.STRING, allowNull: false },
    isbn: { type: DataTypes.STRING, allowNull: false, unique: true },
    anio_publicacion: DataTypes.INTEGER,
    copias_disponibles: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: { min: 0 } // R6: No puede ser negativo
    },
    activo: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, {
    sequelize,
    modelName: 'Libro',
    tableName: 'Libros'
  });
  return Libro;
};
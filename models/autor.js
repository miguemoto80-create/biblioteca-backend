'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Autor extends Model {
    static associate(models) {
      Autor.belongsToMany(models.Libro, {
        through: 'LibroAutores',
        foreignKey: 'autor_id',
        otherKey: 'libro_id',
        as: 'libros'
      });
    }
  }
  Autor.init({
    nombre: { type: DataTypes.STRING, allowNull: false },
    apellido: { type: DataTypes.STRING, allowNull: false },
    nacionalidad: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Autor',
    tableName: 'Autores'
  });
  return Autor;
};
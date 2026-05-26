'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Libros', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      titulo: { allowNull: false, type: Sequelize.STRING },
      isbn: { allowNull: false, unique: true, type: Sequelize.STRING },
      anio_publicacion: { type: Sequelize.INTEGER },
      copias_disponibles: { 
        allowNull: false, 
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      activo: { type: Sequelize.BOOLEAN, defaultValue: true },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Libros');
  }
};
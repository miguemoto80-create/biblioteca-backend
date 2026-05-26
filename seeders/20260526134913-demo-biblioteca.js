'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    const ahora = new Date();

    await queryInterface.bulkInsert('Autores', [
      { id: 1, nombre: 'Gabriel', apellido: 'García Márquez', nacionalidad: 'Colombiano', createdAt: ahora, updatedAt: ahora },
      { id: 2, nombre: 'Isabel', apellido: 'Allende', nacionalidad: 'Chilena', createdAt: ahora, updatedAt: ahora },
      { id: 3, nombre: 'Mario', apellido: 'Vargas Llosa', nacionalidad: 'Peruano', createdAt: ahora, updatedAt: ahora }
    ], {});

    await queryInterface.bulkInsert('Libros', [
      { id: 1, titulo: 'Cien años de soledad', isbn: '978-0307474728', anio_publicacion: 1967, copias_disponibles: 3, activo: true, createdAt: ahora, updatedAt: ahora },
      { id: 2, titulo: 'El amor en los tiempos del cólera', isbn: '978-0307387264', anio_publicacion: 1985, copias_disponibles: 2, activo: true, createdAt: ahora, updatedAt: ahora },
      { id: 3, titulo: 'La casa de los espíritus', isbn: '978-1400034680', anio_publicacion: 1982, copias_disponibles: 4, activo: true, createdAt: ahora, updatedAt: ahora },
      { id: 4, titulo: 'La ciudad y los perros', isbn: '978-6071110596', anio_publicacion: 1963, copias_disponibles: 1, activo: true, createdAt: ahora, updatedAt: ahora },
      { id: 5, titulo: 'Conversación en La Catedral', isbn: '978-8420421445', anio_publicacion: 1969, copias_disponibles: 0, activo: true, createdAt: ahora, updatedAt: ahora }
    ], {});

    await queryInterface.bulkInsert('LibroAutores', [
      { libro_id: 1, autor_id: 1, createdAt: ahora, updatedAt: ahora },
      { libro_id: 2, autor_id: 1, createdAt: ahora, updatedAt: ahora },
      { libro_id: 3, autor_id: 2, createdAt: ahora, updatedAt: ahora },
      { libro_id: 4, autor_id: 3, createdAt: ahora, updatedAt: ahora },
      { libro_id: 5, autor_id: 3, createdAt: ahora, updatedAt: ahora }
    ], {});

    await queryInterface.bulkInsert('Usuarios', [
      { id: 1, nombre: 'Miguel Mejia', email: 'miguel@upc.edu.co', activo: true, createdAt: ahora, updatedAt: ahora },
      { id: 2, nombre: 'Ana Fontalvo', email: 'ana@upc.edu.co', activo: true, createdAt: ahora, updatedAt: ahora }
    ], {});

    const fechaDevEsp = new Date();
    fechaDevEsp.setDate(fechaDevEsp.getDate() + 7);

    await queryInterface.bulkInsert('Prestamos', [
      { libro_id: 1, usuario_id: 1, fecha_prestamo: ahora, fecha_dev_esp: fechaDevEsp, fecha_dev_real: null, createdAt: ahora, updatedAt: ahora },
      { libro_id: 3, usuario_id: 2, fecha_prestamo: ahora, fecha_dev_esp: fechaDevEsp, fecha_dev_real: null, createdAt: ahora, updatedAt: ahora }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Prestamos', null, {});
    await queryInterface.bulkDelete('Usuarios', null, {});
    await queryInterface.bulkDelete('LibroAutores', null, {});
    await queryInterface.bulkDelete('Libros', null, {});
    await queryInterface.bulkDelete('Autores', null, {});
  }
};
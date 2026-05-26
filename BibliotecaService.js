'use strict';

const { Libro, Autor, Usuario, Prestamo, sequelize } = require('./models');

class BibliotecaService {

  // OP1: Registrar un libro con sus autores
  async registrarLibro(datosLibro, autorIds) {
    const t = await sequelize.transaction();
    try {
      const nuevoLibro = await Libro.create(datosLibro, { transaction: t });
      if (autorIds && autorIds.length > 0) {
        await nuevoLibro.addAutores(autorIds, { transaction: t });
      }
      await t.commit();
      console.log(`✔️ Libro "${nuevoLibro.titulo}" registrado con éxito.`);
      return nuevoLibro;
    } catch (error) {
      await t.rollback();
      console.error('❌ Error al registrar libro:', error.message);
      throw error;
    }
  }

  // OP2: Listar libros activos (Evita N+1)
  async listarLibrosActivos() {
    try {
      const libros = await Libro.findAll({
        where: { activo: true },
        include: [{
          model: Autor,
          as: 'autores',
          attributes: ['nombre', 'apellido'],
          through: { attributes: [] }
        }]
      });
      return libros;
    } catch (error) {
      console.error('❌ Error al listar libros:', error.message);
      throw error;
    }
  }

  // OP3: Registrar un préstamo (Con Transacción)
  async registrarPrestamo(libroId, usuarioId, diasPrestamo = 7) {
    const t = await sequelize.transaction();
    try {
      const libro = await Libro.findByPk(libroId, { transaction: t });
      if (!libro || !libro.activo) throw new Error('El libro no existe o no está activo.');
      if (libro.copias_disponibles <= 0) throw new Error('No hay copias disponibles.');

      libro.copias_disponibles -= 1;
      await libro.save({ transaction: t });

      const fechaPrestamo = new Date();
      const fechaDevEsp = new Date();
      fechaDevEsp.setDate(fechaDevEsp.getDate() + diasPrestamo);

      const nuevoPrestamo = await Prestamo.create({
        libro_id: libroId,
        usuario_id: usuarioId,
        fecha_prestamo: fechaPrestamo,
        fecha_dev_esp: fechaDevEsp,
        fecha_dev_real: null
      }, { transaction: t });

      await t.commit();
      return nuevoPrestamo;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // OP4: Registrar devolución
  async registrarDevolucion(prestamoId) {
    const t = await sequelize.transaction();
    try {
      const prestamo = await Prestamo.findByPk(prestamoId, { transaction: t });
      if (!prestamo || prestamo.fecha_dev_real) throw new Error('Préstamo no válido o ya devuelto.');

      prestamo.fecha_dev_real = new Date();
      await prestamo.save({ transaction: t });

      const libro = await Libro.findByPk(prestamo.libro_id, { transaction: t });
      libro.copias_disponibles += 1;
      await libro.save({ transaction: t });

      await t.commit();
      return prestamo;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  // OP5: Consultar préstamos activos
  async consularPrestamosActivos() {
    try {
      return await Prestamo.findAll({
        where: { fecha_dev_real: null },
        include: [
          { model: Libro, as: 'libro', attributes: ['titulo'] },
          { model: Usuario, as: 'usuario', attributes: ['nombre'] }
        ]
      });
    } catch (error) {
      throw error;
    }
  }
}

// OJO AQUÍ: Asegúrate de que esta línea quede exactamente así al final del archivo
module.exports = new BibliotecaService();
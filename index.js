'use strict';

const BibliotecaService = require('./BibliotecaService');

async function ejecutarPruebas() {
  console.log('--- 🚀 INICIANDO PRUEBAS DEL BACKEND --- \n');

  try {
    // 1. Listar libros activos (Evita N+1 usando Include)
    console.log('1. Probando Listar Libros Activos (Sin N+1)...');
    const libros = await BibliotecaService.listarLibrosActivos();
    console.log(JSON.stringify(libros, null, 2));
    console.log('\n----------------------------------------\n');

    // 2. Registrar un nuevo libro con su autor (Usa Transacción)
    console.log('2. Probando Registrar un Libro Nuevo...');
    await BibliotecaService.registrarLibro({
      titulo: 'El coronel no tiene quien le escriba',
      isbn: '978-0307474739',
      anio_publicacion: 1961,
      copias_disponibles: 5
    }, [1]); // ID 1 es Gabo (inyectado por el seeder)
    console.log('\n----------------------------------------\n');

    // 3. Probar un préstamo exitoso (Resta 1 al stock)
    console.log('3. Realizando un préstamo exitoso...');
    await BibliotecaService.registrarPrestamo(1, 1); // Libro ID 1, Usuario ID 1
    console.log('\n----------------------------------------\n');

    // 4. Probar la validación de stock cero (Dispara el Rollback)
    console.log('4. Intentando prestar un libro sin stock (Conversación en La Catedral tiene stock 0)...');
    try {
      await BibliotecaService.registrarPrestamo(5, 2); // Libro ID 5 se cargó con 0 copias
    } catch (e) {
      console.log('🔥 ¡Perfecto! La transacción falló controladamente e hizo Rollback:', e.message);
    }
    console.log('\n----------------------------------------\n');

    // 5. Consultar los préstamos que siguen activos
    console.log('5. Consultando Préstamos Activos en el Sistema...');
    const activos = await BibliotecaService.consularPrestamosActivos();
    console.log(`Se encontraron ${activos.length} préstamos activos.`);

  } catch (error) {
    console.error('Ocurrió un error inesperado en las pruebas:', error);
  } finally {
    process.exit();
  }
}

ejecutarPruebas();
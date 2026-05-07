// Importamos la librería chalk
import chalk from 'chalk';

// Mensajes iniciales
console.log(chalk.blue('👋 ¡Bienvenido a la Terminal Parlante!'));
console.info(chalk.green('ℹ️ Esta terminal está viva... y tiene estilo.'));
console.warn(chalk.yellow('⚠️ Atención: Esto puede ponerse colorido.'));
console.error(chalk.red('❌ Error simulado: algo salió demasiado bien.'));
console.log(chalk.magenta('💡 Recuerda: la práctica hace al programador.'));

// BONUS: función básica
function saludar(nombre) {
  console.log(chalk.cyan(`Hola ${nombre}, ¡bienvenido al mundo JavaScript! 🌍`));
}

// Función para simular error (Equipo B)
function simularError() {
  console.warn(chalk.yellow('⚠️ Advertencia: Se ha detectado un problema inesperado'));
  console.error(chalk.red('❌ Error: No se pudo completar la operación'));
  console.log(chalk.green('✅ Recuperación exitosa: El sistema ha vuelto a la normalidad'));
}

// Prueba de funciones
saludar("Equipo JS");
simularError();



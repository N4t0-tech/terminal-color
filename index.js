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

// Función mostrarEstado
function mostrarEstado() {
  console.log(chalk.blue('Inicio de programa'));
  console.info(chalk.green('Proceso de ejecucion'));
  console.warn(chalk.yellow('Advertencia: revise el sistema'));
  console.error(chalk.red('Finalizacion'));
}

// Prueba de funciones
saludar("Equipo JS");
mostrarEstado();

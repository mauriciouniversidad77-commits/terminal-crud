const { resolve } = require("path/posix");

require("colors");

const mostrarMenu = () => {
  return new Promise((resolve) => {
    console.clear();
    console.log("==================".green);
    console.log("Seleccione una opción".green);
    console.log("================== \n".green);

    console.log(`${"1.".green} crear una tarea`);
    console.log(`${"2.".green} listar tareas`);
    console.log(`${"3.".green} listar tareas completadas`);
    console.log(`${"4.".green} listar tareas completadas`);
    console.log(`${"5.".green} completar tareas`);
    console.log(`${"6.".green} borrar  tarea`);
    console.log(`${"0.".green} salir\n`);

    const redline = require("readline").createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    redline.question(`seleccione una opción: `, (opt) => {
      redline.close();
      resolve(opt);
    });
  });
};

const pausa = () => {
  return new Promise((resolve) => {
    const redline = require("readline").createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    redline.question(`\nPresione ${"enter".green} para continuar\n`, (opt) => {
      redline.close();
      resolve();
    });
  });
};

module.exports = {
  mostrarMenu,
  pausa,
};

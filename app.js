const { mostrarMenu, pausa } = require("./helpers/mensajes");

require("colors");

const main = async () => {
  console.clear();

  //   pausa();
  let opt = "";
  do {
    opt = await mostrarMenu();
    await pausa();
  } while (opt != "0");
};

main();

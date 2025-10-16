const rl = require("../Interacao/interacao");

function Gameover() {
  console.log("\n\nVc perdeu infelizmente, boa sorte na proxima!\n");
  process.exit(0);
}
function encerramento() {
  console.log("Jogo encerrado. Até mais!");
  process.exit(0);
}

module.exports = { Gameover: Gameover, encerramento: encerramento };

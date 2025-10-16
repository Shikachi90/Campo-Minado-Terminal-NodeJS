// Importa módulo para interação com o usuário via terminal
const rl = require("./utils/Interacao/interacao");
const {
  col,
  lin,
  mines,
  campo,
  campoEsc,
  COL_LETTERS,
  RED,
  GREEN,
  YELLOW,
  BLUE,
  GRAY,
  NEGRITO,
} = require("./global");

/*
  Mapeamento dos valores das casas do campo:
  0 = nulo (vazio)
  1-8 = quantidade de minas ao redor
  9 = mina
  10 = bandeira
  -1 = casa não revelada
*/

// Importa funções do menu para interação do usuário
const { menuInicial } = require("./utils/Interacao/Inicio");

// Função principal que inicia o menu do jogo
async function iniciarApp() {
  await menuInicial();
}

module.exports = { iniciarApp: iniciarApp };

// Inicia o jogo ao executar o arquivo
iniciarApp();

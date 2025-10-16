const rl = require("./Interacao/interacao");
const {
  BLUE,
  RED,
  GREEN,
  YELLOW,
  GRAY,
  NEGRITO,
  RESET,
  WHITE,
} = require("../global");
const { gerarCampo, campo, campoEsc, imprimirCampo } = require("../index");

var lin = 0;
var col = 0;
var min = 0;
const COL_LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

module.exports = {
  escolherCasa: escolherCasa,
  menuInicial: menuInicial,
};

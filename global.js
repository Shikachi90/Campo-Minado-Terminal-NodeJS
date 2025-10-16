var lin = 0;
var col = 0;
var mines = 0;
// Letras para identifiicar linhas visualmente
const COL_LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Matrizes que representam o campo real e o campo visível ao jogador
var campo = [];
var campoEsc = [];

const RESET = "\x1b[0m";
const RED = "\x1b[31m";
const GREEN = "\x1b[32m";
const YELLOW = "\x1b[33m";
const BLUE = "\x1b[34m";
const GRAY = "\x1b[90m";
const NEGRITO = "\x1b[1m";
const WHITE = "\x1b[37m";

const dificuldades = {
  facil: [9, 9, 10],
  medio: [16, 16, 40],
  dificil: [16, 30, 99],
};

module.exports = {
  RESET: RESET,
  RED: RED,
  GREEN: GREEN,
  YELLOW: YELLOW,
  BLUE: BLUE,
  GRAY: GRAY,
  NEGRITO: NEGRITO,
  WHITE: WHITE,
  col: col,
  lin: lin,
  mines: mines,
  campo: campo,
  campoEsc: campoEsc,
  COL_LETTERS: COL_LETTERS,
  dificuldades: dificuldades,
};

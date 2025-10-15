// Importa módulo para interação com o usuário via terminal
const rl = require("./interacao");
// Importa biblioteca para colorir textos no terminal
const chalk = require("chalk");

/*
  Mapeamento dos valores das casas do campo:
  0 = nulo (vazio)
  1-8 = quantidade de minas ao redor
  9 = mina
  10 = bandeira
  -1 = casa não revelada
*/

// Variáveis globais para dimensões do campo e quantidade de minas
var col = 3;
var lin = 3;
var mines = 1;
// Letras para identificar linhas visualmente
const COL_LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Matrizes que representam o campo real e o campo visível ao jogador
var campo = [];
var campoEsc = [];

// Inicializa o campo minado com dimensões e minas informadas
function gerarCampo(linhas, colunas, minas) {
  lin = linhas;
  col = colunas;
  mines = minas;

  // Preenche as matrizes com valores padrão
  for (let i = 0; i < lin; i++) {
    campo[i] = [];
    campoEsc[i] = [];
    for (let j = 0; j < col; j++) {
      campo[i][j] = 0; // 0 = vazio
      campoEsc[i][j] = -1; // -1 = não revelado
    }
  }
  espalharMina(); // Adiciona as minas
}

// Importa funções do menu para interação do usuário
const { escolherCasa, menuInicial } = require("./menu");

// Espalha as minas aleatoriamente pelo campo
function espalharMina() {
  let placedMines = 0;
  while (placedMines < mines) {
    const colMine = Math.floor(Math.random() * col);
    const linMine = Math.floor(Math.random() * lin);

    // Garante que não haja minas duplicadas na mesma posição
    if (campo[linMine][colMine] !== 9) {
      campo[linMine][colMine] = 9;
      placedMines++;
    }
  }
  espalharNumeros(); // Calcula os números ao redor das minas
}

// Calcula os números de casas adjacentes às minas
function espalharNumeros() {
  for (let i = 0; i < lin; i++) {
    for (let j = 0; j < col; j++) {
      if (campo[i][j] === 9) {
        verificarMine(i, j);
      }
    }
  }
  imprimirCampo(campoEsc); // Mostra campo inicial ao jogador
}

// Incrementa o valor das casas ao redor de uma mina
function verificarMine(l, c) {
  l = Number(l);
  c = Number(c);
  for (let i = -1; i < 2; i++) {
    for (let j = -1; j < 2; j++) {
      if (i === 0 && j === 0) continue; // Ignora a própria mina
      const linhaValida = l + i >= 0 && l + i < lin;
      const colunaValida = c + j >= 0 && c + j < col;
      if (!linhaValida || !colunaValida) continue;
      // Só incrementa se não for mina ou bandeira
      if (campo[l + i][c + j] !== 9 && campo[l + i][c + j] !== 10) {
        campo[l + i][c + j] += 1;
      }
    }
  }
}

// Exibe o campo minado no terminal, formatando visualmente
function imprimirCampo(campo, modo) {
  console.clear(); // Limpa o terminal para atualizar o campo

  console.log("-----------------------------------------");
  console.log(chalk.green(`CAMPO MINADO (${campo.length}x${campo[0].length})`));
  console.log("-----------------------------------------");

  const lin = campo.length;
  const col = campo[0].length;

  // Cabeçalho das colunas
  let header = chalk.blue("  | ");
  for (let j = 0; j < col; j++) {
    const letraColuna = j;
    header +=
      chalk.yellow(letraColuna.toString().padEnd(2, " ")) + chalk.blue("| ");
  }
  console.log(header);
  console.log(chalk.blue("-".repeat(col * 4 + 5)));

  // Exibe cada linha do campo
  for (let i = 0; i < lin; i++) {
    let linhaFormatada = chalk.yellow(COL_LETTERS[i]) + chalk.blue(" | ");

    for (let j = 0; j < col; j++) {
      const celula = campo[i][j];
      let caractere = "";

      // Define o símbolo a ser exibido conforme o valor da célula
      if (celula === 9) caractere = chalk.red("*"); // Mina
      else if (celula === 0) caractere = ""; // Vazio
      else if (celula === -1) caractere = chalk.gray("▪"); // Não revelado
      else if (celula === 10) caractere = chalk.red("⚑"); // Bandeira
      else caractere = chalk.green(celula.toString()); // Número

      // Padroniza o tamanho da célula para alinhamento visual
      const celulaFormatada = caractere.padEnd(1, " ");

      linhaFormatada += celulaFormatada + chalk.blue(" | ");
    }

    console.log(linhaFormatada);
    console.log(chalk.blue("-".repeat(col * 4 + 5)));
  }

  // Se não estiver em modo de visualização, pede próxima jogada
  if (!modo) {
    escolherCasa(abrirCasa);
  }
}

// Realiza a ação de abrir uma casa ou lidar com bandeira
function abrirCasa(acao, linha, coluna) {
  console.log(`Ação: ${acao}, Linha: ${linha}, Coluna: ${coluna}`);
  let campoValor = campo[linha][coluna];
  console.log(campoValor);
  let campoEscValor = campoEsc[linha][coluna];

  linha = Number(linha);
  coluna = Number(coluna);

  if (acao == "a") {
    // Se não for mina, revela a casa
    if (campoValor < 9) {
      campoEsc[linha][coluna] = campoValor;
      imprimirCampo(campoEsc);

      // Se for vazio, abre casas ao redor
      if (campoValor == 0) {
        abrirCasaEmVolta(linha, coluna);
        imprimirCampo(campoEsc);
      }
    } else if (campoValor == 10) {
      // Não permite abrir casa com bandeira
      console.log(
        "Não é possivel abrir uma casa aonde tem uma bandeira, retire a bandeira e abra a casa"
      );
      imprimirCampo(campoEsc);
    } else {
      // Se for mina, mostra campo e encerra jogo
      imprimirCampo(campo, 1);
      Gameover();
    }
  } else if (acao == "b") {
    // Alterna bandeira na casa
    if (campoEscValor == -1) {
      campoEsc[linha][coluna] = 10;
      imprimirCampo(campoEsc);
    } else if (campoEscValor == 10) {
      campoEsc[linha][coluna] = -1;
      imprimirCampo(campoEsc);
    } else {
      console.log("Não é possivel colocar bandeira nessa casa");
      imprimirCampo(campoEsc);
    }
  } else {
    // Caso ação inválida
    console.log("mano.. como tu fez isso??");
    imprimirCampo(campoEsc);
  }
}
// Revela casas ao redor de uma casa vazia
function abrirCasaEmVolta(linha, coluna) {
  for (let i = -1; i < lin; i++) {
    for (let j = -1; j < col; j++) {
      const linhaValida = linha + i >= 0 && linha + i < lin;
      const colunaValida = coluna + j >= 0 && coluna + j < col;
      if (linhaValida && colunaValida) {
        // Só revela se não for mina ou bandeira
        if (
          campo[linha + i][coluna + j] !== 9 &&
          campoEsc[linha + i][coluna + i] !== 10
        ) {
          campoEsc[linha + i][coluna + j] = campo[linha + i][coluna + j];
        } else {
          break;
        }
      }
    }
  }
}

// Exibe mensagem de fim de jogo e reinicia o app
function Gameover() {
  console.log("Fim de jogo!");
  iniciarApp();
}

// Função principal que inicia o menu do jogo
async function iniciarApp() {
  await menuInicial(gerarCampo);
}

// Inicia o jogo ao executar o arquivo
iniciarApp();

module.exports = gerarCampo;

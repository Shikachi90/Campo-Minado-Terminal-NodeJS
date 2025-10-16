var varGlobal = require("./../../global");

const { imprimirCampo } = require("./ImprimirCampo");

// Gera o campo minado com as dimensões e número de minas especificados

function gerarCampo(linhas, colunas, minas) {
  varGlobal.lin = linhas;
  varGlobal.col = colunas;
  varGlobal.mines = minas;

  // Preenche as matrizes com valores padrão
  for (let i = 0; i < linhas; i++) {
    varGlobal.campo[i] = [];
    varGlobal.campoEsc[i] = [];
    for (let j = 0; j < colunas; j++) {
      varGlobal.campo[i][j] = 0; // 0 = vazio
      varGlobal.campoEsc[i][j] = -1; // -1 = não revelado
    }
  }
  espalharMina(); // Adiciona as minas
}

function espalharMina() {
  let placedMines = 0;
  while (placedMines < varGlobal.mines) {
    const colMine = Math.floor(Math.random() * varGlobal.col);
    const linMine = Math.floor(Math.random() * varGlobal.lin);

    // Garante que não haja minas duplicadas na mesma posição
    if (varGlobal.campo[linMine][colMine] !== 9) {
      varGlobal.campo[linMine][colMine] = 9;
      placedMines++;
    }
  }
  espalharNumeros(); // Calcula os números ao redor das minas
}

// Calcula os números de casas adjacentes às minas
function espalharNumeros() {
  for (let i = 0; i < varGlobal.lin; i++) {
    for (let j = 0; j < varGlobal.col; j++) {
      if (varGlobal.campo[i][j] === 9) {
        verificarMine(i, j);
      }
    }
  }
  imprimirCampo(varGlobal.campoEsc); // Mostra campo inicial ao jogador
  console.log(
    `Campo de ${varGlobal.lin}x${varGlobal.col} com ${varGlobal.mines} minas gerado com sucesso!`
  );
}

// Incrementa o valor das casas ao redor de uma mina
function verificarMine(l, c) {
  l = Number(l);
  c = Number(c);
  for (let i = -1; i < 2; i++) {
    for (let j = -1; j < 2; j++) {
      if (i === 0 && j === 0) continue; // Ignora a própria mina
      const linhaValida = l + i >= 0 && l + i < varGlobal.lin;
      const colunaValida = c + j >= 0 && c + j < varGlobal.col;
      if (!linhaValida || !colunaValida) continue;
      // Só incrementa se não for mina ou bandeira
      if (
        varGlobal.campo[l + i][c + j] !== 9 &&
        varGlobal.campoEsc[l + i][c + j] !== 10
      ) {
        varGlobal.campo[l + i][c + j] += 1;
      }
    }
  }
}

module.exports = { gerarCampo, espalharMina, espalharNumeros, verificarMine };

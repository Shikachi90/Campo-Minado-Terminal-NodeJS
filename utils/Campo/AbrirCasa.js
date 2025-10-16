const varGlobal = require("../../global");
const { imprimirCampo } = require("./ImprimirCampo");
const { Gameover } = require("../Interacao/Exit");

// Abre uma casa no campo minado

function abrirCasa(acao, linha, coluna) {
  let campoValor = varGlobal.campo[linha][coluna];
  let campoEscValor = varGlobal.campoEsc[linha][coluna];

  linha = Number(linha);
  coluna = Number(coluna);

  if (acao == "a") {
    // Se não for mina, revela a casa
    if (campoValor < 9) {
      varGlobal.campoEsc[linha][coluna] = campoValor;
      imprimirCampo(varGlobal.campoEsc);

      // Se for vazio, abre casas ao redor
      if (campoValor == 0) {
        abrirCasaEmVolta(linha, coluna);
        imprimirCampo(varGlobal.campoEsc);
      }
    } else if (campoEscValor == 10) {
      // Não permite abrir casa com bandeira
      console.log(
        "Não é possivel abrir uma casa aonde tem uma bandeira, retire a bandeira e abra a casa"
      );
      imprimirCampo(varGlobal.campoEsc);
    } else {
      // Se for mina, mostra campo e encerra jogo
      imprimirCampo(varGlobal.campo, 1);
      Gameover();
    }
  } else if (acao == "b") {
    // Alterna bandeira na casa
    if (campoEscValor == -1) {
      varGlobal.campoEsc[linha][coluna] = 10;
      imprimirCampo(varGlobal.campoEsc);
    } else if (campoEscValor == 10) {
      varGlobal.campoEsc[linha][coluna] = -1;
      imprimirCampo(varGlobal.campoEsc);
    } else {
      console.log("Não é possivel colocar bandeira nessa casa");
      imprimirCampo(varGlobal.campoEsc);
    }
  } else {
    // Caso ação inválida
    console.log("mano.. como tu fez isso??");
    imprimirCampo(campoEs - c);
  }
}
// Revela casas ao redor de uma casa vazia
function abrirCasaEmVolta(linha, coluna) {
  for (let i = -1; i < varGlobal.lin; i++) {
    for (let j = -1; j < varGlobal.col; j++) {
      const linhaValida = linha + i >= 0 && linha + i < varGlobal.lin;
      const colunaValida = coluna + j >= 0 && coluna + j < varGlobal.col;
      if (linhaValida && colunaValida) {
        // Só revela se não for mina ou bandeira
        if (
          varGlobal.campo[linha + i][coluna + j] !== 9 &&
          varGlobal.campoEsc[linha + i][coluna + i] !== 10
        ) {
          varGlobal.campoEsc[linha + i][coluna + j] =
            varGlobal.campo[linha + i][coluna + j];
        } else {
          break;
        }
      }
    }
  }
}

module.exports = { abrirCasa: abrirCasa };

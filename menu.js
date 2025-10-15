const rl = require("./interacao");

var lin = 0;
var col = 0;
var min = 0;
const COL_LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

function resVerification(res, modo) {
  if (!res) return "";
  let result = res;
  if (modo == 1) {
    result = result.trim().toLowerCase().replaceAll(" ", "");
  } else if (modo == 2) {
    result = result.toLowerCase().replaceAll(" ", ",");
  }

  return result;
}

async function menuInicial(b) {
  // Usa await para esperar o input do usuário
  let res = await rl.question("O que você deseja fazer? : [novojogo/sair] ");
  res = resVerification(res, 1);

  switch (res) {
    case "novojogo":
      novoJogoMenu(b); // Aguarda a conclusão do menu do novo jogo
      // Após o novoJogoMenu, o loop continua para o menuInicial
      break;
    case "sair":
    case "exit":
      encerramento();
      rl.close();
      break;
    default:
      console.log(
        `\nComando "${res}" não reconhecido. Tente "novojogo" ou "sair".\n`
      );
      menuInicial();
    // O loop continua, repetindo a pergunta
  }
}
async function novoJogoMenu(b) {
  let res = await rl.question(
    "Quantas linhas, colunas e minas vc gostaria de adicionar? [Ex: 20, 20, 10 ou facil, medio, dificil] :  "
  );
  res = resVerification(res, 2).split(",");

  if (
    res.length === 3 &&
    inteiroPos(res[0], 0, 46) &&
    inteiroPos(res[1], 0, 29) &&
    inteiroPos(res[2], 0, res[0] * res[1])
  ) {
    let [linhas, colunas, minas] = res.map(Number);

    linhas = Number(linhas);
    colunas = Number(colunas);
    minas = Number(minas);

    if (linhas > 45 || colunas > 29 || minas > linhas * colunas) {
      console.log(
        "\nOs valores máximos são 45 para linhas e colunas são 28, e o número de minas deve ser menor que o produto de linhas e colunas.\n"
      );

      novoJogoMenu(b);
      return; // Sai da função para evitar continuar a execução
    }

    lin = linhas;
    col = colunas;
    min = minas;
    console.log(
      `\nNovo jogo iniciado: Linhas: ${linhas}, Colunas: ${colunas}, Minas: ${minas}. Boa sorte!\n`
    );

    b(linhas, colunas, minas);

    // Aqui você chamaria a função que de fato constrói e inicia o jogo
    // await iniciarJogo(linhas, colunas, minas);
  } else {
    console.log(
      "\nFormato inválido. Por favor, use 'linhas colunas minas' ou um nível pré-definido.\n"
    );
    novoJogoMenu();
  }
}

function inteiroPos(n, min, max) {
  //console.log(`n:${n} t:${t}`);

  n = Number(n);

  if (isNaN(n)) {
    console.log("Não é numero");
    return false;
  }
  if (n > min && n < max && !isNaN(n)) {
    console.log("É numero");
    return true;
  } else if (n < min || n > max) {
    console.log(`Fora do intervalo ${min} a ${max}`);
    return false;
  }
  return false;
}

async function escolherCasa(b) {
  let res = await rl.question(
    "Escolha uma casa para abrir [Ex: bandeira/abrir, linha, coluna | 'a 4 5' abrir casa em 4 5, 'b 6 7' colocar bandeira em 6 7, 'r 3 16' remover bandeira em 3 16 ]"
  );
  res = resVerification(res, 2).split(",");

  if (
    res.length === 3 &&
    (res[0] === "a" || res[0] === "b") &&
    COL_LETTERS.includes(res[1]) &&
    COL_LETTERS.indexOf(res[1]) < lin &&
    inteiroPos(res[2], -1, lin)
  ) {
    let [acao, linha, coluna] = res.map(String);

    acao = String(acao);
    linha = COL_LETTERS.indexOf(String(linha));
    coluna = Number(coluna);

    console.log(`Ação: ${acao}, Linha: ${linha}, Coluna: ${coluna}`);

    b(acao, linha, coluna);
  } else if (res[0] === "sair" || res[0] === "exit") {
    encerramento();
    rl.close();
  } else {
    console.log(
      "Comando não reconhecido, a formatação deve ser feita com espaços entre cada parametro! "
    );
    escolherCasa(b);
  }
}

function encerramento() {
  console.log("Jogo encerrado. Até mais!");
  process.exit(0);
}

module.exports = {
  escolherCasa: escolherCasa,
  menuInicial: menuInicial,
};

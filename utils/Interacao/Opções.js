const rl = require("../Interacao/interacao");

let inicio = true;

const { resVerification, inteiroPos } = require("../Interacao/Verificação");
const { encerramento } = require("../Interacao/Exit");
const { escolherCasa } = require("../Interacao/Jogo");

const { gerarCampo } = require("../Campo/Gerarcampo");

const {
  WHITE,
  GREEN,
  RED,
  YELLOW,
  BLUE,
  RESET,
  GRAY,
  dificuldades,
} = require("../../global");

const { imprimirCampo } = require("../Campo/ImprimirCampo");

async function novoJogoMenu() {
  if (inicio) {
    console.clear();
  }
  console.log(
    `${GREEN}-----------------------------------------` +
      `\n${GREEN}CONFIGURAÇÃO DE JOGO!` +
      `\n${GREEN}-----------------------------------------`
  );
  let res = await rl.question(
    `${WHITE}Escolha o nível de dificuldade ou personalize \n ` +
      `\n${GREEN}|  facil` +
      `\n${YELLOW}|  medio` +
      `\n${RED}|  dificil` +
      `\n${BLUE}|  defina personalizado (linhas colunas minas) \n` +
      `\n${WHITE}Exemplo: 10 10 20 (10 linhas, 10 colunas, 20 minas) \n` +
      `${WHITE}Valores máximos: 45 linhas, 28 colunas e minas < linhas * colunas \n\n` +
      `${WHITE}Sua escolha: ` +
      `${WHITE}`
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
        `${RED}\nOs valores máximos são 45 para linhas e colunas são 28, e o número de minas deve ser menor que o produto de linhas e colunas.\n`
      );
    }
    gerarCampo(linhas, colunas, minas);

    console.log(
      `\nNovo jogo iniciado: Linhas: ${linhas}, Colunas: ${colunas}, Minas: ${minas}. Boa sorte!\n`
    );
    escolherCasa();
    return; // Sai da função para evitar continuar a execução

    // Aqui você chamaria a função que de fato constrói e inicia o jogo
    // await iniciarJogo(linhas, colunas, minas);
  } else if (res[0] === "facil" || res[0] === "medio" || res[0] === "dificil") {
    let [linhas, colunas, minas] = dificuldades[res];

    linhas = Number(linhas);
    colunas = Number(colunas);
    minas = Number(minas);

    gerarCampo(linhas, colunas, minas);
    escolherCasa();
    return; // ai da função para evitar continuar a execução
  } else if (res[0] === "sair" || res[0] === "exit") {
    encerramento();
    rl.close();
  } else {
    console.clear();
    console.log(
      `\n\n${RED}Formato inválido. Por favor, use 'linhas colunas minas' ou um nível pré-definido.\n`
    );
    novoJogoMenu();
    return; // Sai da função para evitar continuar a execução
  }
}

module.exports = { novoJogoMenu: novoJogoMenu };

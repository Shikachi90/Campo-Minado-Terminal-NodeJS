const rl = require("../Interacao/interacao");
const { abrirCasa } = require("../Campo/AbrirCasa");
const { resVerification, inteiroPos } = require("../Interacao/Verificação");
const { encerramento } = require("../Interacao/Exit");
const { imprimirCampo } = require("../Campo/ImprimirCampo");
const varGlobal = require("../../global");

async function escolherCasa() {
  let res = await rl.question(
    `${varGlobal.WHITE}\n\nEscolha uma casa para abrir` +
      `${varGlobal.WHITE}Para abrir vc deve escolher a sua ` +
      `${varGlobal.GREEN}ação (a = abrir, b = bandeira/remover), ` +
      `${varGlobal.BLUE}letra da linha ` +
      `${varGlobal.RESET}e ` +
      `${varGlobal.YELLOW}número da coluna ` +
      `\n\n${varGlobal.WHITE}Exemplo: a A 3 (abrir a casa na linha A coluna 3)` +
      `\n${varGlobal.WHITE}Exemplo: b B 4 (colocar ou retirar bandeira na casa coluna B linha 4)` +
      `\n${varGlobal.WHITE}Para sair do jogo digite "sair" ou "exit"` +
      `\n\n${varGlobal.WHITE}Sua escolha: ` +
      `${varGlobal.GREEN}`
  );
  res = resVerification(res, 2).split(",");

  if (
    res.length === 3 &&
    (res[0] === "a" || res[0] === "b") &&
    varGlobal.COL_LETTERS.includes(res[1]) &&
    varGlobal.COL_LETTERS.indexOf(res[1]) < varGlobal.lin &&
    inteiroPos(res[2], -1, varGlobal.lin)
  ) {
    let [acao, linha, coluna] = res.map(String);

    acao = String(acao);
    linha = varGlobal.COL_LETTERS.indexOf(String(linha));
    coluna = Number(coluna);

    abrirCasa(acao, linha, coluna);
  } else if (res[0] === "sair" || res[0] === "exit") {
    encerramento();
    rl.close();
  } else {
    imprimirCampo(varGlobal.campoEsc);
    console.log(
      `\n\n${varGlobal.RED}Comando não reconhecido, a formatação deve ser feita com espaços entre cada parametro! `
    );
    escolherCasa();
  }
  escolherCasa(); // Continua o jogo
}

module.exports = { escolherCasa: escolherCasa };

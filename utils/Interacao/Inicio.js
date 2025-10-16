const rl = require("../Interacao/interacao");

const { encerramento } = require("./Exit");
const { resVerification } = require("./Verificação");
const { novoJogoMenu } = require("./Opções");
const { WHITE, GREEN, RED, GRAY, RESET } = require("../../global");

let inicio = true;

async function menuInicial() {
  // Usa await para esperar o input do usuário
  if (inicio) {
    console.clear();
    console.log(
      `${GREEN}-----------------------------------------` +
        `\n${GREEN}BEM VINDO AO CAMPO MINADO!` +
        `\n${GREEN}-----------------------------------------`
    );
    inicio = false;
  }
  let res = await rl.question(
    `\n${WHITE}O que você deseja fazer? \n` +
      `\n${GREEN}|   novojogo \n` +
      `${RED}|   sair \n\n` +
      `${RESET}Sua escolha: ` +
      `${WHITE}`
  );
  res = resVerification(res, 1);

  switch (res) {
    case "novojogo":
      novoJogoMenu(); // Aguarda a conclusão do menu do novo jogo
      // Após o novoJogoMenu, o loop continua para o menuInicial
      break;
    case "sair":
    case "exit":
      encerramento();
      rl.close();
      break;
    default:
      console.clear();
      console.log(
        `\n${RED}Comando "${res}" não reconhecido. Tente "novojogo" ou "sair".\n`
      );
      menuInicial();
    // O loop continua, repetindo a pergunta
  }
}

module.exports = { menuInicial: menuInicial };

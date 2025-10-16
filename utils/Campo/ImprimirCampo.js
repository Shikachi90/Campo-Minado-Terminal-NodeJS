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
} = require("./../../global");

// Exibe o campo minado no terminal, formatando visualmente
function imprimirCampo(campo) {
  console.clear(); // Limpa o terminal para atualizar o campo

  console.log(`${GREEN}-----------------------------------------`);
  console.log(`${GREEN}CAMPO MINADO (${campo.length}x${campo[0].length})`);
  console.log(`${GREEN}-----------------------------------------`);

  const lin = campo.length;
  const col = campo[0].length;

  // Cabeçalho das colunas
  let header = "  | ";
  for (let j = 0; j < col; j++) {
    const letraColuna = j;
    header += YELLOW + letraColuna.toString().padEnd(2, " ") + `${BLUE}| `;
  }
  console.log(header);
  console.log(`${BLUE}-`.repeat(col * 4 + 5));

  // Exibe cada linha do campo
  for (let i = 0; i < lin; i++) {
    let linhaFormatada = YELLOW + COL_LETTERS[i] + `${BLUE} | `;

    for (let j = 0; j < col; j++) {
      const celula = campo[i][j];
      let caractere = "";

      // Define o símbolo a ser exibido conforme o valor da célula
      if (celula === 9) caractere = `${RED}*`; // Mina
      else if (celula === 0) caractere = ""; // Vazio
      else if (celula === -1) caractere = `${GRAY}▪`; // Não revelado
      else if (celula === 10) caractere = `${RED}⚑`; // Bandeira
      else caractere = GREEN + celula.toString(); // Número

      // Padroniza o tamanho da célula para alinhamento visual
      const celulaFormatada = caractere.padEnd(1, " ");

      linhaFormatada += celulaFormatada + `${BLUE} | `;
    }

    console.log(linhaFormatada);
    console.log(`${BLUE}-`.repeat(col * 4 + 5));
  }
}

module.exports = { imprimirCampo };

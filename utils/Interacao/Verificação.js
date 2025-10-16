const rl = require("../Interacao/interacao");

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

function inteiroPos(n, min, max) {
  n = Number(n); // 0

  if (isNaN(n)) {
    console.log("Não é numero");
    return false;
  }
  if (n > min && n < max) {
    return true;
  } else if (n < min || n > max) {
    console.log(`Fora do intervalo ${min} a ${max}`);
    return false;
  }
  return false;
}

module.exports = { resVerification: resVerification, inteiroPos: inteiroPos };

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite a quantidade de vitorias: ", (vitoriasInput) => {
  rl.question("Digite a quantidade de derrotas: ", (derrotasInput) => {
    
    const vitorias = parseInt(vitoriasInput);
    const derrotas = parseInt(derrotasInput);
    const saldoVitorias = vitorias - derrotas;

    function validarNivel(saldo) {
      if (saldo <= 10) return "Ferro";
      else if (saldo >= 11 && saldo <= 20) return "Bronze";
      else if (saldo >= 21 && saldo <= 50) return "Prata";
      else if (saldo >= 51 && saldo <= 80) return "Ouro";
      else if (saldo >= 81 && saldo <= 90) return "Diamante";
      else if (saldo >= 91 && saldo <= 100) return "Lendário";
      else return "Imortal";
    }

    const nivel = validarNivel(saldoVitorias);

    console.log(`O Herói tem de saldo de ${saldoVitorias} Vitorias e está no nível de ${nivel}.`);
    
    rl.close();
  });
});
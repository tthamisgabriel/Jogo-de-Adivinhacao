let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativasRestantes = 10;

const inputPalpite = document.getElementById('palpite');
const botaoChutar = document.getElementById('botaoChutar');
const mensagem = document.getElementById('mensagem');
const tentativas = document.getElementById('tentativas');
const botaoReiniciar = document.getElementById('botaoReiniciar');


tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

botaoChutar.addEventListener('click', function() {
  const palpite = Number(inputPalpite.value);

  if (palpite < 1 || palpite > 100 || isNaN(palpite)) {
    mensagem.textContent = 'Digite um número entre 1 e 100!';
    return;
  }

  tentativasRestantes--; 

  if (palpite === numeroSecreto) {
    mensagem.textContent = `🎉 Você acertou! O número era ${numeroSecreto}.`;
    botaoChutar.disabled = true; 
    botaoReiniciar.style.display = 'inline-block';

  } else if (palpite < numeroSecreto) {
    mensagem.textContent = 'O número secreto é MAIOR.';
  } else {
    mensagem.textContent = 'O número secreto é MENOR.';
  }

  tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

  
  if (tentativasRestantes === 0 && palpite !== numeroSecreto) {
    mensagem.textContent = `😢 Você perdeu! O número era ${numeroSecreto}.`;
    botaoChutar.disabled = true;
    botaoReiniciar.style.display = 'inline-block';

  }

  inputPalpite.value = '';
  inputPalpite.focus(); 
});

botaoReiniciar.addEventListener('click', function() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  tentativasRestantes = 10;
  mensagem.textContent = '';
  tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;
  inputPalpite.value = '';
  botaoChutar.disabled = false;
  botaoReiniciar.style.display = 'none';
  inputPalpite.focus();
});

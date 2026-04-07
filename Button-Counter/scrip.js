const resultElement = document.getElementById('result');
const btnSoma = document.getElementById('btn-soma');
const btnSubtracao = document.getElementById('btn-subtração');

let count = 0;

btnSoma.addEventListener('click', () => {
  count += 1;
  resultElement.textContent = count;
});

btnSubtracao.addEventListener('click', () => {
  count -= 1;
  resultElement.textContent = count;
});

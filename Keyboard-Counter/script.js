let count = 0;
const resultElement = document.getElementById('result');

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowUp') {
    count += 1;
    resultElement.textContent = count;
  } else if (event.key === 'ArrowDown') {
    count -= 1;
    resultElement.textContent = count;
  }
});
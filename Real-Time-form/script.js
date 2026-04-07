const input = document.getElementById('textinput');
const result = document.getElementById('result');

input.addEventListener('input', () => {
  const text = input.value;
  result.textContent = text || 'Digite...';
  if (text.length > 10) {
    result.style.color = 'red';
  } else {
    result.style.color = 'black';
  }
});
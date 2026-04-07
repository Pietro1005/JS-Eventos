const square = document.getElementById('square');

square.addEventListener('mouseover', () => {
  square.textContent = 'Sobre mim';
  square.style.backgroundColor = 'blue';
});

square.addEventListener('mousedown', () => {
  square.textContent = 'Pressionado';
  square.style.backgroundColor = 'red';
});

square.addEventListener('mouseup', () => {
  square.textContent = 'Solto';
  square.style.backgroundColor = 'green';
});

square.addEventListener('mouseout', () => {
  square.textContent = 'Quadrado';
  square.style.backgroundColor = 'lightgray';
});
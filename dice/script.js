function getNumber() {
  const number = Math.random() * (7 - 1) + 1;
  const result = Math.floor(number)
  
  const resultP = document.querySelector('#result')
  resultP.textContent = result
}
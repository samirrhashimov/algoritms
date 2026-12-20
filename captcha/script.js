function regenerate() {
  const symbolsList = []
  
  for (let i = 0; i < 6; i++) {
    const randomNumber = getNumber()
    const symbol = String.fromCharCode(randomNumber);
    symbolsList.push(symbol)
  }
  
  const captcha = symbolsList.join('')
  const captchaText = document.querySelector('.captchaText')
  
  captchaText.textContent = captcha
}

function check() {
  const userInput = document.querySelector('.userInput').value
  const captcha = document.querySelector('.captchaText').textContent
  const result = document.querySelector('#result')
  
  if (userInput === captcha) {
    result.textContent = 'Passed'
    result.style.color = '#008800'
  }
  else {
    result.textContent = 'Failed'
    result.style.color = '#bb0000'
  }
}

function getNumber() {
  const number = Math.random() * (122 - 48) + 48;
  const result = Math.floor(number)
  
  return result;
}
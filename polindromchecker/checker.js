function submit() {
  const rawWord = document.querySelector('.textInput').value
  const word = rawWord.toLowerCase()
  
  const reverseWord = word.split("").reverse().join("")
  console.log(reverseWord)
  const result = word == reverseWord
  
  const resultP = document.querySelector('#result')
  if (result) {
    resultP.textContent = 'This is Polindrom'
  }
  else {
    resultP.textContent = 'This is not Polindrom'
  }
}
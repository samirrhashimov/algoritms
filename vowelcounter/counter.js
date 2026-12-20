function submit() {
  const rawWord = document.querySelector('.textInput').value
  const lowerWord = rawWord.toLowerCase()
  
  const letterList = lowerWord.split('')
  const vowel = ["a", "ı", "o", "u", "e", "ə", "i", "ö", "ü"]
  
  const intersection = letterList.filter(letter => {
    return vowel.includes(letter)
  })
  
  const result = intersection.length
  
  const resultText = document.querySelector('#result')
  
  resultText.textContent = result
}
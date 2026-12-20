function submit() {
  const rawSentence = document.querySelector('.textInput').value
  
  const sentence = rawSentence.trim()
  const words = sentence.split(" ")
  const filteredWords = words.filter((word) => word !== "")
  console.log(filteredWords)
  const wordCount = filteredWords.length
  
  const result = document.querySelector('#result')
  result.textContent = wordCount
}
function submit() {
  const rawNumber = document.querySelector('.numberInput').value
  const numberList = rawNumber.split("")
  const resultP = document.querySelector('#result')
  
  console.log(numberList)
  
  let totalSumDouble = 0
  let totalSumSingle = 0
  let totalSum = 0
  
  numberList.forEach((digit, index) => {
    currentDigit = Number(digit)
    if (index % 2 === 0) {
      currentDigit *= 2
      if (currentDigit > 9) {
        currentDigit -= 9
      }
      totalSumDouble += currentDigit;
    }
    else {
      totalSumSingle += currentDigit;
    }
  })
  
  totalSum = totalSumSingle + totalSumDouble
  if (totalSum % 10 === 0) {
    result.textContent = 'Bu kart doğrudur'
    result.style.color = '#008800'
  }
  else {
    result.textContent = 'Bu kart yanlışdır'
    result.style.color = '#bb0000'
  }
}
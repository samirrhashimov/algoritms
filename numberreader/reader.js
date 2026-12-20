function submit() {
   const onluqlar = ["", "on", "iyirmi", "otuz", "qırx", "əlli", "altmış", "yetmiş", "səksən", "doxsan"]
   const teklikler = ["sıfır", "bir", "iki", "üç", "dörd", "beş", "altı", "yeddi", "səkkiz", "doqquz"]
   
   const eded = document.querySelector('.numberInput').value
   const result = document.querySelector('#result')
   
   const x = Math.floor(eded / 10)
   const y = eded % 10
   
   if (x === 0) {
     result.textContent = onluqlar[x]
   }
   
   if (eded / 10 == 0) {
     result.textContent = onluqlar[x]
   }
   else if (y === 0) {
     result.textContent = onluqlar[x]
   }
   else {
     const resultNumber = onluqlar[x] + " " + teklikler[y]
     result.textContent = resultNumber
   }
}
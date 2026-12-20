const shift = 3

let passwords = JSON.parse(localStorage.getItem('myPasswords')) || [];

function encrypt(text) {
  let result = ''
  
  for (let i = 0; i < text.length; i++) {
    let charCode = text.charCodeAt(i);
    let newCode = charCode + shift;
    result += String.fromCharCode(newCode);
  }
  return result;
}

function decrypt(text) {
  let result = ''
  
  for (let i = 0; i < text.length; i++) {
    let charCode = text.charCodeAt(i);
    let newCode = charCode - shift;
    result += String.fromCharCode(newCode);
  }
  return result;
}

function addPassword() {
  const passwordName = document.querySelector('#passwordName').value
  const password = document.querySelector('#password').value
  
  if (!passwordName || !password) {
    alert("Please fill in all fields!");
    return;
  }
  
  const hashedPassword = encrypt(password)
  saveData(passwordName, hashedPassword)
  
  document.querySelector('#passwordName').value = '';
  document.querySelector('#password').value = '';
}

function saveData(name, password) {
  passwords.push({
    name: name,
    password: password
  })
  
  localStorage.setItem('myPasswords', JSON.stringify(passwords));
  
  listPasswords();
}


function listPasswords() {
  const listContainer = document.querySelector('.passwordList')
  
  listContainer.innerHTML = '';
  
  if (passwords.length === 0) {
    listContainer.innerHTML = '<p>No passwords have here</p>'
    return;
  }
  
  passwords.forEach((item) => {
    const itemElement = document.createElement('div');
    
    itemElement.className = 'data'
    itemElement.innerHTML = `
    <p class="dataTitle">${item.name}</p>
    <p class="dataContent">${item.password}<span onclick="showPassword(event)">(Show)</span></p>`
    
    listContainer.appendChild(itemElement)
  })
}

function showPassword(e) {
  const parentParagraph = e.target.parentElement;
  const hashedPassword = parentParagraph.firstChild.textContent;
  const decryptedPassword = decrypt(hashedPassword)
  const passwordArea = parentParagraph
  
  passwordArea.textContent = decryptedPassword
}

function openMenu() {
  const menu = document.querySelector('.menu')
  const openBtn = document.querySelector('.openMenuBtn')
  const closeBtn = document.querySelector('.closeMenuBtn')
  const listContainer = document.querySelector('.passwordList')
  
  
  menu.style.display = 'flex'
  openBtn.style.display = 'none'
  closeBtn.style.display = 'flex'
  listContainer.style.padding = '0px 0px 0px 0px'
}

function closeMenu() {
  const menu = document.querySelector('.menu')
  const openBtn = document.querySelector('.openMenuBtn')
  const closeBtn = document.querySelector('.closeMenuBtn')
  const listContainer = document.querySelector('.passwordList')
  
  menu.style.display = 'none'
  openBtn.style.display = 'flex'
  closeBtn.style.display = 'none'
  listContainer.style.padding =  '70px 0px 0px 0px'
}

document.addEventListener('DOMContentLoaded', listPasswords);


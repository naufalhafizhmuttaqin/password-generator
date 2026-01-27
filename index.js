let passwordLength = document.getElementById("passwordLength")
let password = document.getElementById("password")
let saveButton = document.getElementById("saveButton")
let strengthBar = document.getElementById("strengthBar")
let strengthText = document.getElementById("strengthText")

const generatePassword = (len) => {
  const lowerAlphabet = "abcdefghijklmnopqrstuvwxyz"
  const upperAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const numeric = "0123456789"
  const symbol = "!@#$%^&*()_+=-{}[]';:/?.,<>~`"

  const data = lowerAlphabet + upperAlphabet + numeric + symbol
  let generator = '';
  for (let index = 0; index < len; index++) {
    generator += data[Math.floor(Math.random() * data.length)];
  }
  return generator
}

const getPassword = () => {
  if (!passwordLength.value || passwordLength.value < 4) {
    alert("Please enter a password length (minimum 4).")
    return
  }
  const newPassword = generatePassword(passwordLength.value)
  password.value = newPassword
  checkStrength(newPassword)
}

const savePassword = () => {
  document.title = password.value
  saveButton.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(`Your Password = ${document.title}`))
  saveButton.setAttribute('download', 'MyPasswordGeneratorLOG.txt')
}

const copyPassword = () => {
  navigator.clipboard.writeText(password.value)
  alert("Password copied to clipboard!")
}

const checkStrength = (pass) => {
  let strength = 0
  if (pass.length >= 8) strength++
  if (/[A-Z]/.test(pass)) strength++
  if (/[0-9]/.test(pass)) strength++
  if (/[^A-Za-z0-9]/.test(pass)) strength++

  switch (strength) {
    case 1:
      strengthBar.style.width = "25%"
      strengthBar.className = "progress-bar bg-danger"
      strengthText.innerText = "Weak"
      break
    case 2:
      strengthBar.style.width = "50%"
      strengthBar.className = "progress-bar bg-warning"
      strengthText.innerText = "Moderate"
      break
    case 3:
      strengthBar.style.width = "75%"
      strengthBar.className = "progress-bar bg-info"
      strengthText.innerText = "Strong"
      break
    case 4:
      strengthBar.style.width = "100%"
      strengthBar.className = "progress-bar bg-success"
      strengthText.innerText = "Very Strong"
      break
  }
}

const passwordField = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const lenghtPassword = document.getElementById("length");
const numberPassword = document.getElementById("outNumber");

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}<>?";



function generatePassword() {
    let password = "";
    let number = lenghtPassword.value;
    for (let i = 0; i <number ; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars.charAt(randomIndex);
    }
    passwordField.value = password;
}

lenghtPassword.addEventListener("change", (event) => {
  numberPassword.textContent = lenghtPassword.value;
});

document.getElementById("generateBtn").addEventListener("click", generatePassword);

// Copy to clipboard
copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(passwordField.value);
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
});
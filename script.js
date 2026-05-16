const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copy-btn");
const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("length-value");
const lowercase = document.getElementById("lowercase");
const uppercase = document.getElementById("uppercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const generateBtn = document.getElementById("generate-btn");

const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

lengthInput.addEventListener("input", () => {
    lengthValue.textContent = lengthInput.value;
});

function generatePassword() {
    let chars = "";

    if (lowercase.checked) chars += lowercaseChars;
    if (uppercase.checked) chars += uppercaseChars;
    if (numbers.checked) chars += numberChars;
    if (symbols.checked) chars += symbolChars;

    if (chars === "") {
        alert("Оберіть хоча б один тип символів!");
        return;
    }

    let password = "";

    for (let i = 0; i < lengthInput.value; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordInput.value = password;
}

copyBtn.addEventListener("click", () => {
    if (passwordInput.value === "") {
        alert("Спочатку згенеруйте пароль!");
        return;
    }

    navigator.clipboard.writeText(passwordInput.value);
    alert("Пароль скопійовано!");
});

generateBtn.addEventListener("click", generatePassword);

generatePassword();
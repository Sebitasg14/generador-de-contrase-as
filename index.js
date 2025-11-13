const toggleThemeBtn = document.querySelector('#toggle-theme');
const body = document.body;
const passwordOutput = document.querySelector('#password-output')
const copyBtn = document.querySelector('#copy-btn')
const lengthInput = document.querySelector('#length')
const lengthRange = document.querySelector('#password-length')

const uppercase = document.querySelector('#uppercase');
const lowercase = document.querySelector('#lowercase');
const numbers = document.querySelector('#numbers');
const symbols = document.querySelector('#symbols');
const generateBtn = document.querySelector('#generate-btn');


const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'light') {
    body.classList.add('light-mode');
    toggleThemeBtn.textContent = '🌙 Modo oscuro';
} else {
    body.classList.remove('light-mode')
    toggleThemeBtn.textContent = '☀️ Modo claro';
}

toggleThemeBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');

    const isLight = body.classList.contains('light-mode');
    toggleThemeBtn.textContent = isLight ? '🌙 Modo oscuro' : '☀️ Modo claro';

    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

lengthRange.textContent = lengthInput.value;

lengthInput.addEventListener("input", () => {
    lengthRange.textContent = lengthInput.value
})

function evaluateStrength(password) {
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document
        .getElementById('strength-text')
        .querySelector('span');

    let strength = 0;

    if (password.length >= 9) strength++;
    if (password.length >= 16) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    let width = (strength / 6) * 100;
    let color = '#e74c3c'; 
    let label = 'Muy Débil';

    if (strength === 6){
        color = '#009892'
        label = 'Muy fuerte'
    }
    else if (strength === 5) {
        color = '#00c896';
        label = 'Fuerte';
    } else if (strength === 4) {
        color = '#f1c40f';
        label = 'Media';
    } else if (strength === 3) {
        color = '#ff8c00';
        label = 'Baja';
    } else if (strength === 2){
        color = '#e74c3c'; 
        label = 'Débil';
    } else if (strength === 0){
        label = 'Selecciona una opción por lo menos'
    }
    strengthBar.style.width = `${width}%`;
    strengthBar.style.background = `linear-gradient(90deg, ${color}, ${color}aa)`;
    strengthText.textContent = label;
}



function generatePassword() {
    const length = parseInt(lengthInput.value);
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+[]{}|;:,.<>?';

    const activeSets = [];
    if (uppercase.checked) activeSets.push(uppercaseChars);
    if (lowercase.checked) activeSets.push(lowercaseChars);
    if (numbers.checked) activeSets.push(numberChars);
    if (symbols.checked) activeSets.push(symbolChars);

    if (activeSets.length === 0) return '';

    let passwordArray = [];

    activeSets.forEach((set) => {
        const randomChar = set[Math.floor(Math.random() * set.length)];
        passwordArray.push(randomChar);
    });

    const pool = activeSets.join('');
    while (passwordArray.length < length) {
        const randomChar = pool[Math.floor(Math.random() * pool.length)];
        passwordArray.push(randomChar);
    }

    passwordArray = passwordArray.sort(() => Math.random() - 0.5);
    return  passwordArray.join('');
}


generateBtn.addEventListener("click", (e) => {
    e.preventDefault()
    const password = generatePassword();
    evaluateStrength(password);
    passwordOutput.value = password
})

copyBtn.addEventListener("click", () => {
    const password = passwordOutput.value
    if(!password) return

    navigator.clipboard.writeText(password)
    copyBtn.textContent = 'Copiado ✅';

    setTimeout(() => {
        copyBtn.textContent = 'Copiar'
    }, 1500)
})
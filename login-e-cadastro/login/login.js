const cpfEmail = document.querySelector("#cpfeemail");
const password = document.querySelector("#idsenha");
const emailForm = document.querySelector("form");

const resultMessage = document.querySelector("#resultMessage");
const passwordMessage = document.querySelector("#passwordMessage");

emailForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const usuario = cpfEmail.value;
    const senha = password.value;

    // Validar email
    const isValid = validateEmail(usuario);

    if (isValid) {
        resultMessage.textContent = "E-mail válido!";
        resultMessage.style.color = "green";
    } else {
        resultMessage.textContent = "E-mail inválido!";
        resultMessage.style.color = "red";
    }

    // Validar senha
    const senhaValida = validatePassword(senha);

    if (senha.trim() === "") {
        passwordMessage.textContent = "Insira uma senha!";
        passwordMessage.style.color = "red";

    } else if (senhaValida) {
        passwordMessage.textContent = "Senha válida!";
        passwordMessage.style.color = "green";

    } else {
        passwordMessage.textContent = "A senha não atende aos requisitos!";
        passwordMessage.style.color = "red";
    }

    // Redirecionar para a página após clicar no botão Entrar
    if (isValid && senhaValida) {
        window.location.href = "../../html/consultas.html";
    }

});

// Função de validar e-mail
const validateEmail = (cpfEmail) => {

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(cpfEmail);

};

// Função de validar senha
const validatePassword = (senha) => {

    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

    return regex.test(senha);

};
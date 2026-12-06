
const nome = document.querySelector("#idnome");
const cpf = document.querySelector("#idcpf");
const data = document.querySelector("#iddata");
const email = document.querySelector("#idemail");
const password = document.querySelector("#idsenha");
const termos = document.querySelector("#idcheck");

const cadastroForm = document.querySelector("form");

const nomeMessage = document.querySelector("#nomeMessage");
const cpfMessage = document.querySelector("#cpfMessage");
const dataMessage = document.querySelector("#dataMessage");
const emailMessage = document.querySelector("#emailMessage");
const passwordMessage = document.querySelector("#passwordMessage");
const termosMessage = document.querySelector("#termosMessage");


cadastroForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nomeUsuario = nome.value;
    const cpfUsuario = cpf.value;
    const dataUsuario = data.value;
    const emailUsuario = email.value;
    const senha = password.value;


    // Validar nome completo
    const nomeValido = validateName(nomeUsuario);

    if (nomeValido) {
        nomeMessage.textContent = "Nome válido!";
        nomeMessage.style.color = "green";

    } else {
        nomeMessage.textContent = "Insira seu nome completo!";
        nomeMessage.style.color = "red";
    }


    // Validar CPF
    const cpfValido = validateCPF(cpfUsuario);

    if (cpfValido) {
        cpfMessage.textContent = "CPF válido!";
        cpfMessage.style.color = "green";

    } else {
        cpfMessage.textContent = "CPF inválido!";
        cpfMessage.style.color = "red";
    }


    // Validar data de nascimento
    const dataValida = validateDate(dataUsuario);

    if (dataValida) {
        dataMessage.textContent = "Data válida!";
        dataMessage.style.color = "green";

    } else {
        dataMessage.textContent = "Data de nascimento inválida!";
        dataMessage.style.color = "red";
    }


    // Validar e-mail
    const emailValido = validateEmail(emailUsuario);

    if (emailValido) {
        emailMessage.textContent = "E-mail válido!";
        emailMessage.style.color = "green";

    } else {
        emailMessage.textContent = "E-mail inválido!";
        emailMessage.style.color = "red";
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


    // Validar termos de uso
    const termosValidos = termos.checked;

    if (termosValidos) {
        termosMessage.textContent = "";

    } else {
        termosMessage.textContent = "Aceite os termos de uso!";
        termosMessage.style.color = "red";
    }


    // Redirecionar para a tela de login
    if (nomeValido && cpfValido && dataValida &&
        emailValido && senhaValida && termosValidos) {

        window.location.href = "../login/login.html";
    }

});


// Função de validar nome completo
const validateName = (nome) => {

    const regex = /^[\p{L}]+(?:[ '-][\p{L}]+)*\s+[\p{L}]+(?:[ '-][\p{L}]+)*$/u;
    return regex.test(nome.trim());

};


// Função de validar CPF
const validateCPF = (cpf) => {

    cpf = cpf.replace(/[.\-\s]/g, "");

    if (!/^\d{11}$/.test(cpf)) {
        return false;
    }

    if (/^(\d)\1{10}$/.test(cpf)) {
        return false;
    }

    let soma = 0;

    // Primeiro dígito verificador
    for (let i = 0; i < 9; i++) {
        soma += Number(cpf[i]) * (10 - i);
    }

    let resto = (soma * 10) % 11;

    if (resto === 10) {
        resto = 0;
    }

    if (resto !== Number(cpf[9])) {
        return false;
    }

    soma = 0;

    // Segundo dígito verificador
    for (let i = 0; i < 10; i++) {
        soma += Number(cpf[i]) * (11 - i);
    }

    resto = (soma * 10) % 11;

    if (resto === 10) {
        resto = 0;
    }

    return resto === Number(cpf[10]);

};


// Função de validar data de nascimento
const validateDate = (data) => {

    if (data === "") {
        return false;
    }

    const nascimento = new Date(data + "T00:00:00");
    const hoje = new Date();

    return !isNaN(nascimento.getTime()) && nascimento <= hoje;

};


// Função de validar e-mail
const validateEmail = (email) => {

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);

};


// Função de validar senha
const validatePassword = (senha) => {

    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;
    return regex.test(senha);

};

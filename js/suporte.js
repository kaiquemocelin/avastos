
const nome = document.querySelector("#idname");
const email = document.querySelector("#idemail");
const assunto = document.querySelector("#idassunto");
const mensagem = document.querySelector("#idmensagem");

const suporteForm = document.querySelector("form");

const nomeMessage = document.querySelector("#nomeMessage");
const emailMessage = document.querySelector("#emailMessage");
const assuntoMessage = document.querySelector("#assuntoMessage");
const mensagemMessage = document.querySelector("#mensagemMessage");

suporteForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nomeUsuario = nome.value;
    const emailUsuario = email.value;
    const assuntoUsuario = assunto.value;
    const mensagemUsuario = mensagem.value;

    // Validar nome
    const nomeValido = validateName(nomeUsuario);

    if (nomeValido) {
        nomeMessage.textContent = "Nome válido!";
        nomeMessage.style.color = "green";

    } else {
        nomeMessage.textContent = "Insira um nome válido!";
        nomeMessage.style.color = "red";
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

    // Validar assunto
    const assuntoValido = assuntoUsuario !== "";

    if (assuntoValido) {
        assuntoMessage.textContent = "Assunto selecionado!";
        assuntoMessage.style.color = "green";

    } else {
        assuntoMessage.textContent = "Selecione um assunto!";
        assuntoMessage.style.color = "red";
    }

    // Validar mensagem
    const mensagemValida = validateMessage(mensagemUsuario);

    if (mensagemUsuario.trim() === "") {
        mensagemMessage.textContent = "Insira uma mensagem!";
        mensagemMessage.style.color = "red";

    } else if (mensagemValida) {
        mensagemMessage.textContent = "Mensagem válida!";
        mensagemMessage.style.color = "green";

    } else {
        mensagemMessage.textContent = "A mensagem deve ter até 1000 caracteres!";
        mensagemMessage.style.color = "red";
    }

    // Redirecionar após a validação
    if (nomeValido && emailValido && assuntoValido && mensagemValida) {
        window.location.href = "../envios/suporte/envio-suporte.html";
    }

});

// Função de validar nome
const validateName = (nome) => {

    const regex = /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u;

    return regex.test(nome.trim());

};

// Função de validar e-mail
const validateEmail = (email) => {

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

};

// Função de validar mensagem
const validateMessage = (mensagem) => {

    return mensagem.trim() !== "" && mensagem.length <= 1000;

};

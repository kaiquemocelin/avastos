
const agendamento = document.querySelector("#idagendamento");
const unidade = document.querySelector("#idunidade");
const data = document.querySelector("#iddata");
const horario = document.querySelector("#idhorario");
const motivo = document.querySelector("#idmotivo");
const check = document.querySelector("#idcheck");

const agendamentoForm = document.querySelector("form");

const agendamentoMessage = document.querySelector("#agendamentoMessage");
const unidadeMessage = document.querySelector("#unidadeMessage");
const dataMessage = document.querySelector("#dataMessage");
const horarioMessage = document.querySelector("#horarioMessage");
const motivoMessage = document.querySelector("#motivoMessage");
const checkMessage = document.querySelector("#checkMessage");

agendamentoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const agendamentoUsuario = agendamento.value;
    const unidadeUsuario = unidade.value;
    const dataUsuario = data.value;
    const horarioUsuario = horario.value;
    const motivoUsuario = motivo.value;
    const checkUsuario = check.checked;

    // Validar tipo de atendimento
    const agendamentoValido = agendamentoUsuario !== "";

    if (agendamentoValido) {
        agendamentoMessage.textContent = "Serviço selecionado!";
        agendamentoMessage.style.color = "green";

    } else {
        agendamentoMessage.textContent = "Selecione um serviço!";
        agendamentoMessage.style.color = "red";
    }

    // Validar unidade de saúde
    const unidadeValida = unidadeUsuario !== "";

    if (unidadeValida) {
        unidadeMessage.textContent = "Unidade selecionada!";
        unidadeMessage.style.color = "green";

    } else {
        unidadeMessage.textContent = "Selecione uma unidade!";
        unidadeMessage.style.color = "red";
    }

    // Validar data
    const dataValida = validateDate(dataUsuario);

    if (dataUsuario === "") {
        dataMessage.textContent = "Selecione uma data!";
        dataMessage.style.color = "red";

    } else if (dataValida) {
        dataMessage.textContent = "Data válida!";
        dataMessage.style.color = "green";

    } else {
        dataMessage.textContent = "Selecione uma data atual ou futura!";
        dataMessage.style.color = "red";
    }

    // Validar horário
    const horarioValido = validateTime(horarioUsuario);

    if (horarioValido) {
        horarioMessage.textContent = "Horário selecionado!";
        horarioMessage.style.color = "green";

    } else {
        horarioMessage.textContent = "Selecione um horário válido!";
        horarioMessage.style.color = "red";
    }

    // Validar motivo ou observações
    const motivoValido = validateMessage(motivoUsuario);

    if (motivoUsuario.trim() === "") {
        motivoMessage.textContent = "";

    } else if (motivoValido) {
        motivoMessage.textContent = "Observação válida!";
        motivoMessage.style.color = "green";

    } else {
        motivoMessage.textContent = "Limite de 1000 caracteres!";
        motivoMessage.style.color = "red";
    }

    // Validar confirmação dos dados
    if (checkUsuario) {
        checkMessage.textContent = "Dados confirmados!";
        checkMessage.style.color = "green";

    } else {
        checkMessage.textContent = "Confirme os dados informados!";
        checkMessage.style.color = "red";
    }

    // Redirecionar após a validação
    if (agendamentoValido && unidadeValida && dataValida && horarioValido && motivoValido && checkUsuario) {
        window.location.href = "../envios/agendamento/agendamento-solicitado.html";
    }

});

// Função de validar data
const validateDate = (data) => {

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const dataSelecionada = new Date(data + "T00:00:00");
    return data !== "" && dataSelecionada >= hoje;

};

// Função de validar horário
const validateTime = (horario) => {

    const regex = /^(08|09|10|13|14|15):00$/;
    return regex.test(horario);

};

// Função de validar motivo ou observações
const validateMessage = (motivo) => {
    return motivo.length <= 1000;

};


const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Capturando os valores
    const nome = document.getElementById("nome").value.trim();
    const cpf = document.getElementById("cpf").value.replace(/\D/g, "");
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.replace(/\D/g, "");

    let valido = true;

    // Limpar mensagens anteriores
    document.querySelectorAll(".erro").forEach(erro => {
        erro.textContent = "";
    });

    // Validação do nome
    if (nome.split(/\s+/).length < 2) {
        document.getElementById("erro-nome").textContent =
            "Digite seu nome completo.";
        valido = false;
    }

    // Validação do CPF
    function validarCPF(cpf) {
        if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
            return false;
        }

        let soma = 0;

        for (let i = 0; i < 9; i++) {
            soma += Number(cpf[i]) * (10 - i);
        }

        let resto = (soma * 10) % 11;
        if (resto === 10) resto = 0;

        if (resto !== Number(cpf[9])) return false;

        soma = 0;

        for (let i = 0; i < 10; i++) {
            soma += Number(cpf[i]) * (11 - i);
        }

        resto = (soma * 10) % 11;
        if (resto === 10) resto = 0;

        return resto === Number(cpf[10]);
    }

    if (!validarCPF(cpf)) {
        document.getElementById("erro-cpf").textContent =
            "Digite um CPF válido.";
        valido = false;
    }

    // Validação do e-mail
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailValido) {
        document.getElementById("erro-email").textContent =
            "Insira um e-mail válido.";
        valido = false;
    }

    // Validação do telefone
    if (telefone.length !== 10 && telefone.length !== 11) {
        document.getElementById("erro-telefone").textContent =
            "Insira um número de telefone válido.";
        valido = false;
    }

    // Resultado
    if (valido) {
        alert("Inscrição realizada com sucesso!");
    }
});

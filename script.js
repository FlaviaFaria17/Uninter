document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;
    let resposta = document.getElementById("resposta");

    if (nome === "" || email === "" || mensagem === "") {
        resposta.textContent = "Preencha todos os campos corretamente.";
        resposta.style.color = "red";
        return;
    }

    if (!email.includes("@")) {
        resposta.textContent = "Digite um email válido.";
        resposta.style.color = "red";
        return;
    }

    resposta.textContent = "Mensagem enviada com sucesso!";
    resposta.style.color = "green";

    document.getElementById("form").reset();
});

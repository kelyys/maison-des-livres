const formulario = document.getElementById("formCadastro");

formulario.addEventListener("submit", async function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    const usuario = {
        nome: nome,
        email: email,
        senha: senha
    };

    try {

        const resposta = await fetch("/usuarios", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(usuario)
        });

        const mensagem = document.getElementById("mensagem");

        if (resposta.ok) {

            mensagem.textContent = "Cadastro realizado com sucesso!";

        } else {

            mensagem.textContent = "Não foi possível realizar o cadastro.";

        }

    } catch (erro) {

        console.error(erro);

        const mensagem = document.getElementById("mensagem");
        mensagem.textContent = "Erro de comunicação com o servidor.";

    }

});
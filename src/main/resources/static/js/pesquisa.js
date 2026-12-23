const campoPesquisa = document.getElementById("campoPesquisa");
const botaoPesquisa = document.getElementById("botaoPesquisa");
const livros = document.querySelectorAll(".livro-card");
const mensagemPesquisa = document.getElementById("mensagemPesquisa");
const botaoLimpar = document.getElementById("limparPesquisa");
const botoesGenero = document.querySelectorAll(".generos button");

console.log(mensagemPesquisa);

function filtrarLivros() {

    const textoDigitado = campoPesquisa.value.toLowerCase().trim();
    console.log(textoDigitado);

    const generoSelecionado = document.querySelector(".generos button.ativo");
    const genero = generoSelecionado ? generoSelecionado.dataset.genero : "";

    console.log(genero);

    let encontrouLivro = false;

    livros.forEach(function(livro) {

        const titulo = livro.dataset.titulo.toLowerCase();
        const autor = livro.dataset.autor.toLowerCase();
        const generoLivro = livro.dataset.genero;

        const correspondeTexto = titulo.includes(textoDigitado) || autor.includes(textoDigitado);
        const correspondeGenero = genero === "" || generoLivro.split(" ").includes(genero);

        if (correspondeTexto && correspondeGenero) {

            livro.style.display = "block";
            encontrouLivro = true;

        } else {

            livro.style.display = "none";

        }

    });

    if (encontrouLivro) {

        mensagemPesquisa.style.display = "none";

    } else {

        mensagemPesquisa.style.display = "block";

    }

}

botaoPesquisa.addEventListener("click", function() {

    filtrarLivros();

});

campoPesquisa.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        filtrarLivros();

    }

});

botaoLimpar.addEventListener("click", function() {

    campoPesquisa.value = "";

    botoesGenero.forEach(function(botao) {

        botao.classList.remove("ativo");

    });

    livros.forEach(function(livro) {

        livro.style.display = "block";

    });

    mensagemPesquisa.style.display = "none";

    console.log("Pesquisa limpa!");

});

botoesGenero.forEach(function(botao) {

    botao.addEventListener("click", function() {

        botoesGenero.forEach(function(botao) {

            botao.classList.remove("ativo");

        });

        botao.classList.add("ativo");

        console.log("Gênero selecionado:", botao.dataset.genero);

        filtrarLivros();

    });

});
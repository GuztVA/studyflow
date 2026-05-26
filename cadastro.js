document.getElementById("formCadastro").addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;

    // salva o nome no localStorage
    localStorage.setItem("usuario", nome);

    // redireciona para a página inicial
    window.location.href = "index.html";
});
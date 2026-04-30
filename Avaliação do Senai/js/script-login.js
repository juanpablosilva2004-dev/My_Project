const form = document.getElementById("form-login");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    if (!email || !senha) {
        mostrarMensagem("Preencha todos os campos!", "erro");
        return;
    }

    const emailCorreto = "admin@email.com";
    const senhaCorreta = "1234";

    if (email === emailCorreto && senha === senhaCorreta) {

        mostrarMensagem("Login realizado com sucesso!", "sucesso");

        localStorage.setItem("usuarioLogado", email);

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1200);

    } else {
        mostrarMensagem("Email ou senha incorretos!", "erro");
    }
});

function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;

    mensagem.style.padding = "10px";
    mensagem.style.marginBottom = "15px";
    mensagem.style.borderRadius = "8px";
    mensagem.style.textAlign = "center";

    if (tipo === "sucesso") {
        mensagem.style.background = "#2ecc71";
        mensagem.style.color = "white";
    } else {
        mensagem.style.background = "#e74c3c";
        mensagem.style.color = "white";
    }
}
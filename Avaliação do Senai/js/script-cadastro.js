const form = document.getElementById("form-cadastro");
const cepInput = document.getElementById("cep");
const mensagem = document.getElementById("mensagem");

// =========================
// 🔵 BUSCAR CEP (BLUR)
// =========================
cepInput.addEventListener("blur", buscarCEP);

function buscarCEP() {
    const cep = cepInput.value.replace(/\D/g, "");

    console.log("CEP digitado:", cep);

    if (cep.length !== 8) {
        mostrarMensagem("CEP inválido!", "erro");
        return;
    }

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(res => res.json())
        .then(data => {

            if (data.erro) {
                mostrarMensagem("CEP não encontrado!", "erro");
                return;
            }

            document.getElementById("rua").value = data.logradouro || "";
            document.getElementById("bairro").value = data.bairro || "";
            document.getElementById("cidade").value = data.localidade || "";
            document.getElementById("estado").value = data.uf || "";

            mostrarMensagem("Endereço preenchido automaticamente!", "sucesso");
        })
        .catch(() => {
            mostrarMensagem("Erro ao buscar CEP!", "erro");
        });
}

// =========================
// 🟢 SUBMIT DO CADASTRO
// =========================
form.addEventListener("submit", function (e) {
    e.preventDefault();

    console.log("SUBMIT CADASTRO FUNCIONOU");

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const cep = document.getElementById("cep").value.trim();
    const rua = document.getElementById("rua").value.trim();
    const bairro = document.getElementById("bairro").value.trim();
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();
    const senha = document.getElementById("senha").value.trim();

    // =========================
    // ❌ VALIDAÇÃO GERAL
    // =========================
    if (!nome || !email || !cep || !rua || !bairro || !cidade || !estado || !senha) {
        mostrarMensagem("Preencha todos os campos!", "erro");
        return;
    }

    // =========================
    // 💾 CRIA OBJETO USUÁRIO
    // =========================
    const usuario = {
        nome,
        email,
        endereco: {
            cep,
            rua,
            bairro,
            cidade,
            estado
        },
        senha
    };

    console.log("Usuário criado:", usuario);

    // =========================
    // 📦 SALVA NO LOCALSTORAGE
    // =========================
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    usuarios.push(usuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    console.log("Lista salva:", usuarios);

    // =========================
    // ✅ MENSAGEM DE SUCESSO
    // =========================
    mostrarMensagem("Cadastro realizado com sucesso!", "sucesso");

    // =========================
    // 🔁 REDIRECIONAMENTO
    // =========================
    setTimeout(() => {
        window.location.href = "login.html";
    }, 1200);
});

// =========================
// 📢 MENSAGEM NA TELA (DOM)
// =========================
function mostrarMensagem(texto, tipo) {
    console.log("Mensagem:", texto);

    mensagem.textContent = texto;

    mensagem.style.padding = "10px";
    mensagem.style.marginBottom = "10px";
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
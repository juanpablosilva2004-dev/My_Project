document.addEventListener("DOMContentLoaded", function () {

    const botoes = document.querySelectorAll(".filtro");
    const cards = document.querySelectorAll(".destino");

    console.log("JS de destinos carregado");

    botoes.forEach(botao => {
        botao.addEventListener("click", function () {

            const tipo = this.dataset.tipo;

            console.log("clicou:", tipo);

            cards.forEach(card => {

                if (tipo === "todos") {
                    card.style.display = "block";
                } else {
                    card.style.display =
                        card.dataset.tipo === tipo ? "block" : "none";
                }

            });
        });
    });
});
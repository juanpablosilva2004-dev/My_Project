
const form = document.getElementById("form-orcamento");


form.addEventListener("submit", function(e) {
    e.preventDefault();

    
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const destino = form.destino.value.trim();
    const ida = form.ida.value;
    const volta = form.volta.value;
    const pessoas = parseInt(form.pessoas.value);

    
    if (!nome || !email || !destino || !ida || !volta || !pessoas) {
        alert("Preencha todos os campos obrigatórios!");
        return;
    }

    if (pessoas <= 0) {
        alert("Quantidade de pessoas inválida!");
        return;
    }

    if (volta < ida) {
        alert("A data de volta não pode ser antes da ida!");
        return;
    }

    
    const dias = calcularDias(ida, volta);
    const precoPorPessoa = 500;
    const total = dias * precoPorPessoa * pessoas;

    
    mostrarResultado(nome, destino, total, dias, pessoas);
});



function calcularDias(dataIda, dataVolta) {
    const ida = new Date(dataIda);
    const volta = new Date(dataVolta);

    const diff = volta - ida;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
}



function mostrarResultado(nome, destino, total, dias, pessoas) {
    alert(
        `Orçamento gerado!\n\n` +
        `Cliente: ${nome}\n` +
        `Destino: ${destino}\n` +
        `Pessoas: ${pessoas}\n` +
        `Dias: ${dias}\n\n` +
        `Valor estimado: R$ ${total}`
    );

    form.reset();
}
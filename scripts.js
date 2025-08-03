document.addEventListener("DOMContentLoaded", function() {
    
    const form = document.querySelector ("form");
    const inputValor = document.getElementById("valor");
    const divResultado = document.getElementById("resultado");

    form.addEventListener("submit", function(event) {
        event.preventDefault(); 
        
        const ValorPago = parseFloat(inputValor.value.replace("," , "."));

        let TempoEstacionamento = "";
        let troco = 0;

        if (ValorPago >= 3.00) {
            TempoEstacionamento = "120 minutos";
            troco = ValorPago - 3.00;
        } else if (ValorPago >= 1.75) {
            TempoEstacionamento = "60 minutos";
            troco = ValorPago - 1.75;
        } else if (ValorPago >= 1.00) {
            TempoEstacionamento = "30 minutos";
            troco = ValorPago - 1.00;
        } else {
            TempoEstacionamento = "Valor insuficiente! O minimo é R$1,00";
        }   

        let mensagem = `<p>Tempo de estacionamento: <strong>${TempoEstacionamento}</strong></p>`;
        if (troco > 0 && TempoEstacionamento!== "Valor insuficiente! O mínimo é R$1,00.") {
            mensagem += `<p>Troco: <strong>R$ ${troco.toFixed(2)}</strong></p>`;
        }

        divResultado.innerHTML = mensagem;

    });
});




let valor = Number(prompt("Digite o valor da comprar:"));

if (valor >= 100) {
    let desconto = (valor * 0.10);
    let valorComDesconto = (valor - desconto);
    alert("Parabéns! Você ganhou 10% de desconto. Total a pagar: " + valorComDesconto);
} else {
    alert("Você não recebeu desconto. Total a pagar: " + valor);
}

    
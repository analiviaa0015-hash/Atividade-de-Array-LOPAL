let numeros = [];

for (let i = 0; i < 5; i++) {


    while (true) {

        numeros[i]= Number(prompt("Digite o número:"));

     if (isNaN(numeros[i])) {
        alert("Número inválido!");

    }else {
        break
    }
} 
} let mensagem = "=== Números ===\n";

for (let i = 0; i < numeros.length; i++) {
    mensagem += "Números..." + numeros[i] + "\n";
    

}
alert(mensagem)

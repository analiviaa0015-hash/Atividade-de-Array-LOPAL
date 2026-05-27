
let soma = 0;


for (let i = 0;i < 5;i++) {
   
let nome = prompt("Digite o nome..");
let preco = prompt("Digite seu preço...");

    soma+=preco
    
}
alert ("A soma dos produtos é R$" + soma);
let preco;


    while (true){
        preco = Number(prompt("Digite o preço do produto:"));




    // isNan verifica se um caractere é um número
        if (isNaN(preco)) {
            alert("Isso não é um preço válido");
     }else {
        break; 
     }
    }


    produtos[i] = {
        produtoNome: nome,
        produtoPreco: preco,
   
    }




let produtos = [];
let soma = 0;
let preco = 0;
let nome = "";

for (let i = 0;i < 5;i++) {
    

    while(true){
         nome = prompt("Digite o nome..");

         if(nome.trim() === ""){
            alert("Nome não pode ser vazio!");

         }else{
            break;
         }
    }
    

    while(true){
        preco = Number(prompt("Digite seu preço..."));

        if(isNaN(preco)){
            alert("Isso não é um preço válido");
        }else{
            break;
        }

    }

      produtos[i] = {
        nome: nome,
        preco: preco
        

    }

}

let mensagem = "=== PRODUTOS ===\n\n";

for (let i = 0; i < produtos.length; i++) {
    soma += produtos[i].preco;
    mensagem += "Produto:" + produtos[i].nome + "\n";
    mensagem += "Preço: R$" + produtos[i].preco + "\n";

}
mensagem += "Valor total: " + soma;
alert(mensagem)
    




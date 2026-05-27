let produtos = [];
let soma = 0;
let preco = 0;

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

let precoMaior = produtos[0].preco;
let precoMenor = produtos[0].preco;

for (let i = 0; i < produtos.length; i++) {
    soma += produtos[i].preco;
    mensagem += "Produto:" + produtos[i].nome + "\n";
    mensagem += "Preço: R$" + produtos[i].preco + "\n";

    if(produtos[i].preco > precoMaior){
        precoMaior = produtos[i].preco
    }else if(produtos[i].preco < precoMenor){
        precoMenor = produtos[i].preco
    }

}
mensagem += "Valor total: " + soma + "\n";
mensagem += "Preço Maior: " + precoMaior + "\n";
mensagem += "Preço Menor: " + precoMenor + "\n";
alert(mensagem)
    



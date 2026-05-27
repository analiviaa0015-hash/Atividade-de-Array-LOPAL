let personagem = {}

while (true) {
    personagem.nome = prompt("Digite o nome do personagem :");


    if (personagem.nome.trim() == "") {
        alert("Nome inválido!");

    } else {
        break;
    }


} 

while (true) {
    personagem.tipo = prompt("Digite o tipo da obra:");

    //trim remove os espaços da variável
    if (personagem.tipo.trim() == "") {
        alert("Nome inválido!");

    } else {
        break;
    }


} 

while (true) {
    personagem.obra = prompt("Digite a obra:");


    if (personagem.obra.trim() == "") {
        alert("Nome inválido!");

    } else {
        break;
    }
} 


alert("Nome:" + personagem.nome + "\nTipo:" + personagem.tipo + "\nObra:" + personagem.obra);


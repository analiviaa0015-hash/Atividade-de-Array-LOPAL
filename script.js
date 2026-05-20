let nome;
let tipo = [];
let obra = [];

while (true) {
        nome = prompt("Digite o nome do artista:");

        
        if (nome.trim() == "") {
            alert("Nome inválido!");

        } else {
            break;
        }


    }while (true) {
        tipo = prompt("Digite o tipo da obra:");

        //trim remove os espaços da variável
        if (tipo.trim() == "") {
            alert("Nome inválido!");

        } else {
            break;
        }


    }while (true) {
        obra = prompt("Digite a obra:");

        
        if (obra.trim() == "") {
            alert("Nome inválido!");

        } else {
            break;
        }
    } alert ("Nome:" + nome + "\nTipo:" + tipo + "\nObra:" + obra);


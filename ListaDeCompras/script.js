//crie uma sistema onde o usuario possa digitar o nome de um item e adiciona-lo a uma lista de compras. o programa deve armazenar esses itens em um array. Sempre que um iten=m for adicionado, uma função deve ser chamada para listar todos os itens cadastrados ate o momento.

let listaDeCompras = [];

function atualizarTela(){
    let resultado = document.getElementById("resultado")
    resultado.innerText = listaDeCompras.join(", ");
}

function excluirItem(){
    listaDeCompras.pop();
    atualizarTela();
}

function adicionarItem(){
    let input = document.getElementById("itemInput");
    let nomeItem = input.value;

    if(nomeItem != ""){
        listaDeCompras.push(nomeItem);
        input.value = "";
        input.focus();
    }
    
    atualizarTela();
    
}
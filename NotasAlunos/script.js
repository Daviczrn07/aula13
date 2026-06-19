//Desenvolva um script que receba (valores de 0 a 10) o sistema deve armazenar as notas em um array. crie uma função que percorra esse array e separe as notas em duas categorias: "aprovados"(nota >= 7) e "Recuperação" (nota < 7). Exiba 

//function atualizarTela(){let resultado = document.getElementById("resultado")resultado.innerText = listaDeCompras.join(", ");}

let listaDeNotas = [];



function processarDadosDaTurma(){
    let aprovados = 0;
    let recuperacao = 0;
    let somaNotas = 0;
    for (let i = 0; i < listaDeNotas.length; i++){
        if (listaDeNotas[i] >= 7){
        aprovados++
        }
        else{
        recuperacao++
        }
        somaNotas += listaDeNotas[i];
    }
    let mediaTurma = somaNotas/listaDeNotas.length;

    let resultado = document.getElementById("resultado");
    resultado.innerText = `Total de notas: ${listaDeNotas.length}\n Aprovados: ${aprovados}\n Recuperação: ${recuperacao}\n Média da Turma: ${mediaTurma.toFixed(2)}`;

}

function cadastrarNotas(){
    let input = document.getElementById("notaInput");
    let nota = parseFloat(input.value);
    if(nota >= 0 && nota <= 10 && !isNaN(nota)){
        listaDeNotas.push(nota);
        input.value = "";

        processarDadosDaTurma();
    }
    else{
        alert("Digite uma nota válida entre 0 e 10")
    }
    
}
const btnAdicionar = document.getElementById("btnAdicionar");
const tabelaNotas = document.getElementById("tabelaNotas");
const mediaTurma = document.getElementById("mediaTurma");
// essas linhas vão buscar elementos existente no HTML, pelo id e o guardam como variaveis. 

// Objeto para armazenar as matérias e notas
let materias = {};

// Evento do botão
btnAdicionar.addEventListener("click", function () {

    // Pegando os valores do formulário
    const materia = document.getElementById("materia").value;
    const bimestre = document.getElementById("bimestre").value;
    const nota = parseFloat(document.getElementById("nota").value);

    // Validação
    if (materia === "" || bimestre === "" || isNaN(nota)) {
        alert("Preencha todos os campos!");
        return;
    }

    // Criar estrutura da matéria caso não exista
    if (!materias[materia]) {
        materias[materia] = {
            "1º": null,
            "2º": null,
            "3º": null,
            "4º": null
        };
    }

    // Salvar nota no bimestre correspondente
    materias[materia][bimestre] = nota;

    // Atualizar tabela
    atualizarTabela();

    // Limpar campo nota
    document.getElementById("nota").value = "";
});


// Função para atualizar tabela
function atualizarTabela() {

    tabelaNotas.innerHTML = "";

    let somaTurma = 0;
    let quantidadeMaterias = 0;

    // Percorre todas as matérias
    for (let materia in materias) {

        let notas = materias[materia];

        // Pegando notas ou 0
        let n1 = notas["1º"] ?? "-";
        let n2 = notas["2º"] ?? "-";
        let n3 = notas["3º"] ?? "-";
        let n4 = notas["4º"] ?? "-";

        // Array apenas com notas válidas
        let notasValidas = Object.values(notas).filter(n => n !== null);

        // Calculando média
        let media = 0;

        if (notasValidas.length > 0) {
            media = notasValidas.reduce((a, b) => a + b, 0) / notasValidas.length;
        }

        // Status
        let status = media >= 6 ? "Aprovado ✅" : "Reprovado ❌";

        // Soma para média geral
        somaTurma += media;
        quantidadeMaterias++;

        // Criar linha
        let linha = `
            <tr>
                <td>${materia}</td>
                <td>${n1}</td>
                <td>${n2}</td>
                <td>${n3}</td>
                <td>${n4}</td>
                <td>${media.toFixed(1)}</td>
                <td>${status}</td>
            </tr>
        `;

        tabelaNotas.innerHTML += linha;
    }

    // Média geral da turma
    let mediaFinalTurma = 0;

    if (quantidadeMaterias > 0) {
        mediaFinalTurma = somaTurma / quantidadeMaterias;
    }

    mediaTurma.textContent = mediaFinalTurma.toFixed(1);
}
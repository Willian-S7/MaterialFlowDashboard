//variaveis
//sidebar
const btnDashboard = document.getElementById("dashboard");
const btnMateriais = document.getElementById("materiais");
const btnRequisicoes = document.getElementById("requisicoes");
const btnEquipe = document.getElementById("equipe");
const btnConfiguracoes = document.getElementById("configuracoes");

//header
const btnNotificacao = document.querySelector(".notificacao");//aplicado
const dropNotificacao = document.getElementById("dropdown-notif");//aplicado
const qtdNotificacoes = document.querySelector(".contador");
const btnPerfil = document.querySelector(".menu-item button");//aplicado
const dropPerfil = document.getElementById("dropdown-perfil");//aplicado
const btnMeuPerfil = document.querySelector("#dropdown-perfil li:nth-child(1) a");
const btnSair = document.querySelector("#dropdown-perfil li:nth-child(2) a");

//main
const numMateriais = document.querySelector(".card:nth-child(1) h3");//aplicado
const numRequisicoes = document.querySelector(".card:nth-child(2) h3");//aplicado
const numPendentes = document.querySelector(".card:nth-child(3) h3");//aplicado
const numConcluidas = document.querySelector(".card:nth-child(4) h3");//aplicado

//tabela
const tabela = document.querySelector(".tabela tbody");//aplicado
const todasReq = document.querySelector(".requisicoes--recentes a");//aplicado
const btnOrdenar = document.getElementById("btn-ordenar");//aplicado
let ordem = false; //aplicado

let itens =[//aplicado
    { id: 1042, material: "Notebook Dell", quantidade: 30, status: "Concluído" },
    { id: 1041, material: "Teclado mecânico", quantidade: 20, status: "Pendente" },
    { id: 1040, material: "Monitor LG", quantidade: 32, status: "Concluído" },
    { id: 1039, material: "Mouse Logitech", quantidade: 14, status: "Cancelado" }
];

//modal
const btnModal = document.querySelector(".btn--requisicao");//aplicado
const modalOverlay = document.querySelector(".modal-overlay");//aplicado
const btnFechar = document.querySelector(".modal-fechar");//aplicado
const btnCancelar = document.querySelector(".modal-cancelar");//aplicado
const modalForm = document.querySelector(".modal-content");//aplicado
//dados input
const inputMaterial = document.getElementById("material");//aplicado
const inputQuantidade = document.getElementById("quantidade");//aplicado
//fim variaveis

//ordenar tabela
function ordenarMaior(){
    itens.sort((a, b) => b.id - a.id);
}

function ordenarMenor(){
    itens.sort((a, b) => a.id - b.id);
}

btnOrdenar.addEventListener("click", () => {
    ordem = !ordem;
    renderizarTabela();
});

function ordenar(){
        if (ordem) {
        ordenarMenor();
        } else {
            ordenarMaior();
        }
}

//tabela

function renderizarTabela() {
    tabela.replaceChildren();

    ordenar();

    itens.forEach(item =>{

    const id = document.createElement("td");
    const material = document.createElement("td");
    const quantidade = document.createElement("td");
    const status =  document.createElement("td");
    const statusSpan = document.createElement("span");

    

    const linha = document.createElement("tr");

    id.textContent = item.id;
    material.textContent = item.material;
    quantidade.textContent = item.quantidade;
    statusSpan.textContent = item.status

    if (item.status === "Concluído"){
        statusSpan.classList.add("status--concluido");
    }

    if (item.status === "Pendente"){
        statusSpan.classList.add("status--pendente");
    }

    if (item.status === "Cancelado"){
        statusSpan.classList.add("status--cancelado");
    }

    linha.appendChild(id);
    linha.appendChild(material);
    linha.appendChild(quantidade);
    
    status.appendChild(statusSpan);
    linha.appendChild(status);

    tabela.appendChild(linha);
});

}

function atualizarIndicadores() {
    numMateriais.textContent = itens.reduce((total, item) => total + item.quantidade, 0)

    numRequisicoes.textContent = itens.length;

    numPendentes.textContent = itens.filter(item => item.status === "Pendente").length;

    numConcluidas.textContent = itens.filter(item => item.status === "Concluído").length;
}

//salvar historico local
function historicoSalvo() {
    localStorage.setItem("historico", JSON.stringify(itens));
}

function carregarHistorico() {
    const dadosSalvos = localStorage.getItem("historico");

    if (dadosSalvos !== null) {
        itens = JSON.parse(dadosSalvos);
    }
}

carregarHistorico();
renderizarTabela();
atualizarIndicadores();
//fim tabela

//dropdown's
btnNotificacao.addEventListener("click", () => {
    dropNotificacao.classList.toggle("ativo");
    dropPerfil.classList.remove("ativo");
});

btnPerfil.addEventListener("click", () => {
    dropPerfil.classList.toggle("ativo");
    dropNotificacao.classList.remove("ativo");
});

document.addEventListener("click", (event) => {
    console.log(event.target);

    if (!btnNotificacao.contains(event.target) && !dropNotificacao.contains(event.target)) {
        dropNotificacao.classList.remove("ativo");
    }

    if (!btnPerfil.contains(event.target) && !dropPerfil.contains(event.target)) {
        dropPerfil.classList.remove("ativo");
    }
});
//fim dropdown's

//modal
btnModal.addEventListener("click", () => {
    modalOverlay.classList.add("ativo");
});

btnFechar.addEventListener("click", () => {
    modalOverlay.classList.remove("ativo");
});

btnCancelar.addEventListener("click", () => {
    modalOverlay.classList.remove("ativo");
});

modalForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const material = inputMaterial.value;
    const quantidade = Number(inputQuantidade.value);
    
    const novoId = Math.max(0, ...itens.map(item => item.id)) + 1;

    const novaRequisicao = {
        id: novoId,
        material: material,
        quantidade: quantidade,
        status: "Pendente"
    };

    itens.push(novaRequisicao);

    historicoSalvo();
    renderizarTabela();
    atualizarIndicadores();

    modalForm.reset();
    modalOverlay.classList.remove("ativo"); 
});
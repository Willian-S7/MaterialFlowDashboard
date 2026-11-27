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
const btnRequisicao = document.querySelector(".btn--requisicao"); 
const numMateriais = document.querySelector(".card:nth-child(1) h3");//aplicado
const numRequisicoes = document.querySelector(".card:nth-child(2) h3");//aplicado
const numPendentes = document.querySelector(".card:nth-child(3) h3");//aplicado
const numConcluidas = document.querySelector(".card:nth-child(4) h3");//aplicado

//tabela
const tabela = document.querySelector(".tabela tbody");//aplicado
const todasReq = document.querySelector(".requisicoes--recentes a");//aplicado

const itens =[//aplicado
    { id: 1042, material: "Notebook Dell", quantidade: 30, status: "Concluído" },
    { id: 1041, material: "Teclado mecânico", quantidade: 20, status: "Pendente" },
    { id: 1040, material: "Monitor LG", quantidade: 32, status: "Concluído" },
    { id: 1039, material: "Mouse Logitech", quantidade: 14, status: "Cancelado" }
];

//tabela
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

numMateriais.textContent = itens.reduce((total, item) => total + item.quantidade, 0)

numRequisicoes.textContent = itens.length;

numPendentes.textContent = itens.filter(item => item.status === "Pendente").length;

numConcluidas.textContent = itens.filter(item => item.status === "Concluído").length;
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


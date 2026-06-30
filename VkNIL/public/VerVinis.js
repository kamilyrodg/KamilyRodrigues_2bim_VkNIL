let vinis = [];

async function carregarVinis() {
    const resposta = await fetch("/vinis");
    vinis = await resposta.json();

    const lista = document.getElementById("lista-vinis");

    vinis.forEach(vinil => {
        lista.innerHTML += `
            <div class="card-vinil">
                <img src="${vinil.imagem}">
                <div class="infos">
                    <h2>${vinil.nome}</h2>
                    <p class="artista">${vinil.artista}</p>
                    <p class="preco">R$ ${Number(vinil.preco).toFixed(2)}</p>
                    <button class="btn-carrinho" onclick="adicionarCarrinho(${vinil.id})">Adicionar ao carrinho</button>
                </div>
            </div>
        `;
    });
}

carregarVinis();

function adicionarCarrinho(id) {
    const vinil = vinis.find(v => v.id == id);
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    carrinho.push(vinil);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    atualizarQtdCarrinho();
    mostrarToast(`${vinil.nome} foi adicionado ao carrinho!`);
}

function atualizarQtdCarrinho() {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    const qtd = document.getElementById("qtd-carrinho");
    if (qtd) qtd.textContent = carrinho.length;
}

function mostrarToast(mensagem) {
    const toast = document.getElementById("toast");
    toast.textContent = mensagem;
    toast.classList.add("mostrar");
    setTimeout(() => toast.classList.remove("mostrar"), 2000);
}

function abrirCarrinho() {
    carregarCarrinho();
    document.getElementById("carrinho").classList.add("aberto");
}

function fecharCarrinho() {
    document.getElementById("carrinho").classList.remove("aberto");
}

function carregarCarrinho() {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    const container = document.getElementById("itensCarrinho");
    const total = document.getElementById("totalCarrinho");

    container.innerHTML = "";
    let soma = 0;

    carrinho.forEach(produto => {
        soma += Number(produto.preco);

        container.innerHTML += `
            <div class="item-carrinho">
                <img src="${produto.imagem}">
                <div>
                    <h4>${produto.nome}</h4>
                    <p>R$ ${Number(produto.preco).toFixed(2)}</p>
                </div>
            </div>
        `;
    });

    total.textContent = `Total: R$ ${soma.toFixed(2)}`;
}

function esvaziarCarrinho() {
    localStorage.removeItem("carrinho");
    carregarCarrinho();
}

function finalizarcompra() {
    window.location.href = "FinalizarCompra.html";
}

function MPB(){ window.location.href = "MPB.html"; }
function Jazz(){ window.location.href = "Jazz.html"; }
function Rock(){ window.location.href = "Rock.html"; }
function Classica(){ window.location.href = "Classica.html"; }
function Samba(){ window.location.href = "Samba.html"; }
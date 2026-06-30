const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

const container = document.getElementById("itens");
const totalEl = document.getElementById("total");
const mensagem = document.getElementById("mensagem");

function carregarResumo() {

    container.innerHTML = "";

    let total = 0;

    carrinho.forEach(produto => {

        total += Number(produto.preco);

        container.innerHTML += `
            <div class="item">
                <img src="${produto.imagem}" class="img-produto">

                <div class = "info-produto">
                  <p>${produto.nome}</p>
                  <p>R$ ${produto.preco}</p>
                </div>
            </div>
        `;
    });

    totalEl.textContent = `Total: R$ ${total.toFixed(2)}`;
}

carregarResumo();


function finalizarCompra() {

    const nome = document.getElementById("nome").value;
    const endereco = document.getElementById("endereco").value;
    const pagamento = document.querySelector('input[name="pagamento"]:checked');

    // garante que é texto mesmo e não vazio
    if (!nome.trim() || typeof endereco !== "string" || !endereco.trim() || !pagamento) {
        mensagem.textContent = "Preencha todos os campos!";
        mensagem.style.color = "red";
        return;
    }

    localStorage.removeItem("carrinho");

    mensagem.textContent = "Compra realizada com sucesso! 🎉";
    mensagem.style.color = "green";

    container.innerHTML = "";
    totalEl.textContent = "";
}
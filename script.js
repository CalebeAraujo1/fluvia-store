// 1. A lista de produtos
const produtos = [
  { nome: "Camisa listrada", preco: 67.00, publico: "feminino", categoria: "Blusas" },
  { nome: "Calça Azul", preco: 99.00, publico: "feminino", categoria: "Calças" },
  { nome: "blusa cinza", preco: 55.00, publico: "masculino", categoria: "Blusas" },
  {nome: "Blusa azul", preco: 88.00, publico: "feminino", categoria: "Blusas"}
];

// 2. As categorias de cada público
const categorias = {
  feminino: ["Blusas", "Calças", "Shorts", "Conjuntos", "Vestidos", "Fitness"],
  masculino: ["Blusas", "Calças", "Shorts", "Fitness"]
};

// 3. O que está selecionado agora
let publicoAtual = "feminino";
let categoriaAtual = "Blusas";

// 4. As caixas da página
const areaSubabas = document.getElementById("subabas");
const area = document.getElementById("grade-produtos");

// 5. Cria as pílulas do público atual
function mostrarSubabas() {
  areaSubabas.innerHTML = "";

  for (const nome of categorias[publicoAtual]) {
    const botao = document.createElement("button");
    botao.className = "subaba";
    botao.textContent = nome;

    if (nome === categoriaAtual) {
      botao.classList.add("selecionada");
    }

    botao.addEventListener("click", function () {
      categoriaAtual = nome;
      mostrarSubabas();
      mostrarProdutos();
    });

    areaSubabas.appendChild(botao);
  }
}

// 6. Cria os cartões
function mostrarProdutos() {
  area.innerHTML = "";

  for (const produto of produtos) {
    const precoFormatado = produto.preco.toFixed(2).replace(".", ",");
    const mensagem = encodeURIComponent("Olá! Tenho interesse na " + produto.nome);

    if (produto.publico === publicoAtual && produto.categoria === categoriaAtual) {
      area.innerHTML += `
        <article class="cartao">
          <div class="foto"></div>
          <h3>${produto.nome}</h3>
          <p class="preco">R$ ${precoFormatado}</p>
          <a class="botao-whats" href="https://wa.me/5588999966121?text=${mensagem}" target="_blank">Chamar no WhatsApp</a>
        </article>
      `;
    }
  }
}

// 7. Cliques nas abas Feminino e Masculino
const botoesAba = document.querySelectorAll(".aba");

for (const botao of botoesAba) {
  botao.addEventListener("click", function () {
    publicoAtual = botao.dataset.publico;
    categoriaAtual = categorias[publicoAtual][0];

    for (const outro of botoesAba) {
      outro.classList.remove("ativo");
    }
    botao.classList.add("ativo");

    mostrarSubabas();
    mostrarProdutos();
  });
}

// 8. Desenha tudo ao abrir o site
mostrarSubabas();
mostrarProdutos();
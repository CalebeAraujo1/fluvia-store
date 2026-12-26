// 1. A lista de produtos
const produtos = [
  { nome: "Blusa canelada", preco: 79.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa-canelada.jpg" },
  { nome: "Gola Polo Preta", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/golapolopreto.jpg" },
  { nome: "Conjunto Alfaiataria Vermelho", preco: 179.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto-alfaiataria-marant.jpg" },
  {nome: "Gola Polo Rosa", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/golapolorosa.jpg" },
  { nome: "Gola Polo Branca", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/golapolobranca.jpg" },
  { nome: "Gola Polo Azul ", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/golapolopreto2.jpg" },
  { nome: "Gola Polo Azul", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/golapolopreto3.jpg" },
  { nome: "Gola Polo Branca", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/golapolobranca2.jpg" },
  { nome: "Gola Polo Listrada", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/pololistrada.jpg" },

  { nome: "Gola Polo Listrada", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/pololistrada2.jpg" },
  { nome: "Blusa Preta", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusapreta.jpg" },
  { nome: "Conjunto", preco: 169.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto.jpg" },
  { nome: "Blusa Listrada", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusalistrada.jpg" },
  { nome: "Vestido", preco: 239.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_1.jpg" },
  { nome: "Vestido Vermelho", preco: 239.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_vermelho.jpg" },
  { nome: "Vestido Rosa", preco: 249.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_rosa.jpg" },
  { nome: "Conjunto Fit", preco: 210.00, publico: "feminino", categoria: "Fitness", foto: "imagens/conjunto_fit2.jpg" },
  { nome: "Conjunto Fit", preco: 210.00, publico: "feminino", categoria: "Fitness", foto: "imagens/conjunto_fit.jpg" },
  { nome: "Conjunto Fit", preco: 164.00, publico: "feminino", categoria: "Fitness", foto: "imagens/conjunto_fit3.jpg" },
  { nome: "Conjunto Alfaiataria", preco: 179.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_alfaiataria1.jpg" },
  { nome: "Conjunto Fit", preco: 220.00, publico: "feminino", categoria: "Fitness", foto: "imagens/fit_branco.jpg" },
  { nome: "Conjunto Alfaiataira Preto", preco: 179.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_preto.jpg" },
  { nome: "Semi Cropped", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/cropped_marrom.jpg" },
  { nome: "Vestido Preto", preco: 239.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_preto1.jpg" },
  { nome: "Vestido Azul em Polimidia", preco: 339.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_azul1.jpg" },
  { nome: "Vestido Bege na lese", preco: 249.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_branco1.jpg" },
  { nome: "Vestido Vermelho", preco: 239.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_vermelho2.jpg" },
  { nome: "Vestido Detalhe Bordado", preco: 249.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_rosa3.jpg" },
  { nome: "Vestido Rosa", preco: 239.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_rosa2.jpg" },
  { nome: "Conjunto loh", preco: 249.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_loh.jpg" },
  { nome: "Blusa Alfaiataria", preco: 69.00, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_alfaiataria1.jpg" },
  { nome: "Conjunto loh", preco: 239.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_loh2.jpg" },
  { nome: "Conjunto Alfaiataria Marant", preco: 169.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_alfaiatariapreto2.jpg" },
  { nome: "Conjunto Bege", preco: 229.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_bege2.jpg" },
  { nome: "Conjunto Bege", preco: 169.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_bege3.jpg" },
  { nome: "Blusa em Renda", preco: 79.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_renda.jpg" },
  { nome: "Blusa Azul", preco: 79.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_azul1.jpg" },
  { nome: "Vestido", preco: 249.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_laise.jpg" },
  { nome: "Vestido em Poliamida", preco: 199.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_poliamida.jpg" },
  { nome: "Vestido Detalhe Bordado", preco: 249.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_bordado.jpg" },
  { nome: "Vestido em Lese", preco: 249.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_lese.jpg" },
  { nome: "Vestido no Tule", preco: 239.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_tule.jpg" },
  { nome: "Conjunto Bege", preco: 249.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_bege4.jpg" },
  { nome: "T-shirt em Algodão", preco: 39.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_algodao.jpg" },
  { nome: "Blusa Azul", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_azul2.jpg" },
  { nome: "Blusa em Poliamida", preco: 59.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_poliamidaazul.jpg" },
  { nome: "Vestido Vermelho", preco: 239.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_vermelho3.jpg" },
  { nome: "Camisa em Poliamida", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/camisa_poliamida.jpg" },
  { nome: "Body Bege", preco: 91.90, publico: "feminino", categoria: "Blusas", foto: "imagens/body_bege.jpg" },
  { nome: "Conjunto Preto", preco: 239.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_bege5.jpg" },
  { nome: "Conjunto Alfaiataria Marant", preco: 189.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_alfaiataria_verde.jpg" },
  { nome: "Conjunto loh", preco: 239.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_loh3.jpg" },
  { nome: "Blusa em Alfaiataria", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_alfaiataria.jpg" },
  { nome: "Blusa em Alfaiataria", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_alfaiataria2.jpg" },
  { nome: "Blusa Canelada", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_azul.jpg" },
  { nome: "Camiseta em Poliamida", preco: 64.90, publico: "feminino", categoria: "Blusas", foto: "imagens/camiseta_poliamida.jpg" },
  { nome: "Blusa", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa.jpg" },
  { nome: "Blusa em Poa", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_poa.jpg" },
  { nome: "Blusa em Poliamida", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_poliamida.jpg" },
  { nome: "Blusa em Poliamida", preco: 59.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_poliamida2.jpg" },
  { nome: "Conjunto", preco: 239.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_amarelo.jpg" },
  { nome: "Blusa em Poliamida", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_poliamida3.jpg" },
  { nome: "Blusa", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_canelada.jpg" },
  { nome: "Conjunto Vermelho", preco: 249.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_vermelho.jpg" },
  { nome: "Conjunto", preco: 339.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto_preto.jpg" },
  { nome: "Conjunto", preco: 249.90, publico: "feminino", categoria: "Conjuntos", foto: "imagens/conjunto.jpg" },
  { nome: "Blusa", preco: 59.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa2.jpg" },
  { nome: "Vestido", preco: 239.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido_vermelho4.jpg" },
  { nome: "Vestido", preco: 239.90, publico: "feminino", categoria: "Vestidos", foto: "imagens/vestido2.jpg" },
  { nome: "Blusa em Alfaiataria", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_alfaiataria3.jpg" },
  { nome: "Short Alfaiataria", preco: 69.90, publico: "feminino", categoria: "Shorts", foto: "imagens/short_alfaiataria.jpg" },
  { nome: "Blusa Alfaiataria", preco: 69.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_alfaiataria4.jpg" },
  { nome: "Blusa Alfaiataria", preco: 59.90, publico: "feminino", categoria: "Blusas", foto: "imagens/blusa_alfaiataria5.jpg" },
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
         <img class="foto" src="${produto.foto}" alt="${produto.nome}">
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
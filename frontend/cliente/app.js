const API = 'http://localhost:3001/api/public';


let carrinho = [];

async function carregarCardapio() {
  const res = await fetch(`${API}/empresa/1/cardapio`);
  const produtos = await res.json();

  const div = document.getElementById('produtos');
  div.innerHTML = '';

  produtos.forEach(p => {
    div.innerHTML += `
      <div class="card">
        <h3>${p.nome}</h3>
        <p>R$ ${p.preco}</p>
        <button onclick="adicionarCarrinho(${p.id}, '${p.nome}', ${p.preco})">
          Adicionar
        </button>
      </div>
    `;
  });
}

function adicionarCarrinho(id, nome, preco) {
  const item = carrinho.find(i => i.produto_id === id);

  if (item) {
    item.quantidade++;
  } else {
    carrinho.push({
      produto_id: id,
      nome,
      preco,
      quantidade: 1
    });
  }

  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById('listaCarrinho');
  const totalSpan = document.getElementById('total');

  lista.innerHTML = '';
  let total = 0;

  carrinho.forEach(item => {
    total += item.preco * item.quantidade;

    lista.innerHTML += `
      <li>
        ${item.nome} x${item.quantidade} - R$ ${item.preco * item.quantidade}
      </li>
    `;
  });

  totalSpan.innerText = total.toFixed(2);
}

async function finalizarPedido() {
  try {
    const nome = document.getElementById('nomeCliente').value;
    const pagamento = document.getElementById('pagamento').value;

    if (!nome || carrinho.length === 0) {
      return alert('Preencha nome e adicione itens');
    }

    const pedido = {
      cliente_id: 1,
      empresa_id: 1,
      forma_pagamento: pagamento,
      itens: carrinho.map(item => ({
        produto_id: item.produto_id,
        quantidade: item.quantidade
      }))
    };

    const res = await fetch(`${API}/pedido`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pedido)
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.erro);

    alert('Pedido realizado com sucesso! 🎉');

    carrinho = [];
    atualizarCarrinho();

  } catch (err) {
    console.error(err);
    alert('Erro ao enviar pedido');
  }
}

carregarCardapio();
// pegar poções do servidor
async function getPotions(){
  const r = await fetch('/potions');
  return await r.json();
}

// criar cartão do produto
function makeCard(item){
  const node = document.createElement('div');
  node.className = 'product';
  node.innerHTML = `
    <img src="${item.image}" alt="${item.name}">
    <h3>${item.name}</h3>
    <p>${item.description}</p>
    <div class="price">${item.price} moedas</div>
    <div class="meta">Adicionado em: ${new Date(item.createdAt).toLocaleDateString('pt-BR')}</div>
    <button>comprar</button>
  `;
  return node;
}

// renderizar lista
async function showProducts(){
  const list = document.getElementById('products-list');
  list.innerHTML = '';
  const items = await getPotions();
  items.forEach(i => list.appendChild(makeCard(i)));
}

document.addEventListener('DOMContentLoaded', showProducts);

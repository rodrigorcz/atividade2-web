// mostrar lista de produtos com a data de adição
async function getPotionsHistory(){
  const r = await fetch('/potions');
  return await r.json();
}

function makeHistoryCard(p){
  const el = document.createElement('div');
  el.className = 'product';
  el.innerHTML = `
    <img src="${p.image}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>${p.description}</p>
    <div class="meta">Adicionado em: ${new Date(p.createdAt).toLocaleDateString('pt-BR')}</div>
  `;
  return el;
}

async function renderHistory(){
  const list = document.getElementById('history-list');
  list.innerHTML = '';
  const items = await getPotionsHistory();
  // ordenar por createdAt (mais antigo primeiro)
  items.sort((a,b)=> new Date(a.createdAt) - new Date(b.createdAt));
  items.forEach(p => list.appendChild(makeHistoryCard(p)));
}

document.addEventListener('DOMContentLoaded', renderHistory);

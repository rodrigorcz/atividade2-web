// A pagina de admin não possui autenticação real, pode ser acessada com login e senha "admin",
// apenas para exemplificar o conceito de CRUD (Create, Read, Update, Delete) usando a API criada no backend

// pegar poções
async function getPotionsAdmin(){
  const r = await fetch('/potions');
  return await r.json();
}

// remover poção
async function removePotion(id){
  await fetch('/potions/' + id, { method: 'DELETE' });
}

// criar cartão admin
function makeAdminCard(p){
  const el = document.createElement('div');
  el.className = 'product';
  el.innerHTML = `
    <img src="${p.image}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>${p.description}</p>
    <div class="price">${p.price} moedas</div>
    <div class="meta">Adicionado em: ${new Date(p.createdAt).toLocaleDateString('pt-BR')}</div>
    <button class="delete">remover</button>
  `;
  el.querySelector('.delete').addEventListener('click', async ()=>{
    if(!confirm('remover esta poção?')) return;
    await removePotion(p.id);
    refreshAdmin();
  });
  return el;
}

// atualizar lista
async function refreshAdmin(){
  const list = document.getElementById('admin-list');
  list.innerHTML = '';
  const items = await getPotionsAdmin();
  items.forEach(p => list.appendChild(makeAdminCard(p)));
}

// criar poção
document.getElementById('potion-form').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const body = {
    name: fd.get('name'),
    description: fd.get('description'),
    image: fd.get('image'),
    price: parseFloat(fd.get('price'))
  };
  await fetch('/potions', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  e.target.reset();
  refreshAdmin();
});

// login simples: usuario 'admin' e senha 'admin'
document.getElementById('login-btn').addEventListener('click', ()=>{
  const u = document.getElementById('login-user').value.trim();
  const p = document.getElementById('login-pass').value;
  const msg = document.getElementById('login-msg');
  if(u === 'admin' && p === 'admin'){
    // mostrar área admin
    document.getElementById('login-wrap').style.display = 'none';
    document.getElementById('admin-area').style.display = '';
    refreshAdmin();
  } else {
    msg.textContent = 'usuario ou senha inválidos';
  }
});

// logout simples: volta para tela de login
document.getElementById('logout-btn').addEventListener('click', ()=>{
  document.getElementById('admin-area').style.display = 'none';
  document.getElementById('login-wrap').style.display = '';
  document.getElementById('login-user').value = '';
  document.getElementById('login-pass').value = '';
  document.getElementById('login-msg').textContent = '';
});

// permitir envio por enter na senha
document.getElementById('login-pass').addEventListener('keyup', (e)=>{
  if(e.key === 'Enter') document.getElementById('login-btn').click();
});


# Poções e Soluções — README

- Atividade 2 da disciplina SCC0219 - Introdução ao Desenvolvimento Web (2026), onde o objetivo é desenvolver um site de uma pequena loja de poções com backend em Node/Express + Sequelize (SQLite) e frontend estático em `public/`.

Como rodar:
1. Instalar dependências:
```
npm install
```
2. Iniciar o servidor:
```
npm start
```
3. Abrir no navegador: `http://localhost:3000`


**Acesso ao Admin:**
- Vá para `http://localhost:3000/admin.html`.
- Use o login simples: usuário `admin` e senha `admin`.
- No painel admin é possível cadastrar e remover poções.

**Sobre a página de Histórico:**
- `history.html` contém uma breve linha do tempo da loja e uma lista de todos os produtos com a data em que foram adicionados.
- Todas as poções que já existiam no banco foram marcadas com a data `06/06/1867`.
- Poções adicionadas depois usam a data atual (campo `createdAt` do banco) e aparecem na listagem.

Organização de arquivos (resumo):
- `server.js`: servidor Express e rotas (`/potions`).
- `database.js`: configuração do Sequelize (SQLite).
- `models/Potion.js`: modelo Sequelize para as poções.
- `public/`: frontend estático.
	- `index.html`: página da loja.
	- `admin.html`: painel de administração (login: `admin` / `admin`).
	- `history.html`: página com o histórico da loja e lista de produtos com datas.
	- `store.js`, `admin.js`, `history.js`: scripts do frontend.
	- `styles.css`: estilos.

Observações técnicas:
- O campo `createdAt` é gerenciado pelo Sequelize; as entradas iniciais foram criadas com `createdAt: 1867-06-06`.
- Para reconfigurar ou resetar o banco, edite `server.js` (atenção: o script atual faz `sequelize.sync({ force: true })`, que recria o banco a cada início).


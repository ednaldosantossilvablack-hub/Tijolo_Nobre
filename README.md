# Tijolo Nobre — Bar & Experiências

Aplicação Full Stack para cardápio digital e gerenciamento administrativo.

## Tecnologias
- Frontend: React 18, Vite e React Router
- Backend: Node.js 20+, Express e Mongoose
- Banco: MongoDB Atlas
- Autenticação: JWT e bcrypt

## Funcionalidades
- Página inicial com identidade visual vintage.
- Cardápio público carregado do banco, com filtros por categoria.
- Login administrativo.
- Cadastro, edição, ativação/desativação e exclusão de itens.
- Itens inativos aparecem no painel, mas não no cardápio público.
- Rotas administrativas protegidas por JWT.

## Estrutura
- `frontend/`: site público, cardápio e painel administrativo.
- `backend/`: API, autenticação e persistência no MongoDB.

## Configuração
Requisitos: Node.js 20+ e MongoDB.

### Backend
1. Entre em `backend` e execute `npm install`.
2. Copie `.env.example` para `.env` e preencha as variáveis.
3. Execute `npm run seed:admin` uma vez para criar o administrador.
4. Inicie com `npm run dev`.

### Frontend
1. Entre em `frontend` e execute `npm install`.
2. Copie `.env.example` para `.env`.
3. Inicie com `npm run dev`.

## Variáveis do backend
`MONGODB_URI`, `JWT_SECRET` (mínimo 32 caracteres), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CLIENT_URL` e `PORT`.

## Variável do frontend
`VITE_API_URL`: URL pública da API terminada em `/api`.

## Rotas
- `GET /api/health`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/products`
- `GET /api/products/manage` (admin)
- `POST /api/products` (admin)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)

## Publicação
### Railway
Diretório raiz: `backend`; instalação `npm install`; inicialização `npm start`. Configure as variáveis do backend e gere um domínio público.

### Vercel
Diretório raiz: `frontend`; framework Vite; build `npm run build`; saída `dist`. Configure `VITE_API_URL` com o domínio da Railway acrescido de `/api`.

### MongoDB Atlas
Crie um banco e usuário próprios e permita a conexão de rede da Railway. Guarde a URI somente nas variáveis privadas da Railway.

## Segurança
Nunca publique arquivos `.env`, senhas, tokens ou URI real do banco. O `.gitignore` exclui credenciais, dependências e pastas de build. Os itens de demonstração são bebidas sem álcool e alimentos.

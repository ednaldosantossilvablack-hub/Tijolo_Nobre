# Tijolo Nobre — Bar & Experiências

Cardápio digital com painel administrativo para cadastrar e gerenciar produtos. O projeto foi desenvolvido como uma aplicação **Full Stack assistida por Inteligência Artificial**, conforme a atividade prática de Desenvolvimento Full Stack.

## Integrantes e tema

- **Integrantes:** [Preencher com os nomes completos dos integrantes do grupo]
- **Tema escolhido:** Cardápio digital e gerenciamento de produtos para o Tijolo Nobre — Bar & Experiências.

> Antes da entrega, substitua o campo de integrantes pelos nomes reais do grupo.

## Aplicação publicada

- **Frontend (Vercel):** https://tijolonobre.vercel.app/
- **Backend (Railway):** https://tijolonobre-production.up.railway.app/
- **Verificação da API:** https://tijolonobre-production.up.railway.app/api/health
- **Repositório GitHub:** https://github.com/ednaldosantossilvablack-hub/Tijolo_Nobre

## Sobre o projeto

O Tijolo Nobre é um cardápio digital com identidade visual vintage, em tons escuros e detalhes dourados. A aplicação apresenta os produtos ao público e oferece uma área administrativa protegida para gerenciar o cardápio.

O conteúdo demonstrativo é composto por bebidas sem álcool e alimentos.

## Funcionalidades

### Área pública
- Página inicial e navegação para o cardápio.
- Listagem dinâmica de produtos cadastrados no MongoDB.
- Exibição de nome, descrição, preço, categoria e imagem.
- Organização dos produtos por categorias.

### Área administrativa
- Login com e-mail e senha.
- Validação das credenciais no backend.
- Acesso ao painel somente após autenticação válida.
- Cadastro, edição e exclusão de produtos.
- Ativação e desativação de itens.
- Seleção de imagens do computador para os produtos.
- Armazenamento dos dados e das imagens no MongoDB.

## Tecnologias utilizadas

| Camada | Tecnologia |
|---|---|
| Frontend | React e Vite |
| Backend | Node.js e Express |
| Banco de dados | MongoDB Atlas com Mongoose |
| Autenticação | JWT e bcrypt |
| Versionamento | Git e GitHub |
| Hospedagem do frontend | Vercel |
| Hospedagem do backend | Railway |

## Estrutura do repositório

- `frontend/`: aplicação React, páginas, componentes, estilos e comunicação com a API.
- `backend/`: servidor Express, conexão com MongoDB, modelos, autenticação e rotas.

## Como a aplicação funciona

1. O navegador carrega a aplicação React hospedada na Vercel.
2. O frontend faz requisições HTTP para a API hospedada na Railway.
3. O backend valida as requisições e consulta ou altera os documentos no MongoDB Atlas.
4. No login, o backend verifica o e-mail e a senha e retorna um token JWT quando as credenciais são válidas.
5. As rotas administrativas exigem um token válido e uma conta com permissão de administrador.
6. Os produtos cadastrados são recuperados do banco e exibidos no cardápio público.

## Configuração para desenvolvimento local

### Requisitos
- Node.js 20 ou superior.
- npm.
- Uma instância MongoDB (local ou MongoDB Atlas).

### Backend

1. Abra um terminal na pasta `backend`.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie um arquivo `.env` com as variáveis abaixo:

   ```env
   MONGODB_URI=sua_string_de_conexao_mongodb
   JWT_SECRET=uma_chave_secreta_com_pelo_menos_32_caracteres
   ADMIN_EMAIL=seu_email_administrador
   ADMIN_PASSWORD=sua_senha_administrativa
   CLIENT_URL=http://localhost:5173
   PORT=5000
   ```

4. Inicie o servidor:

   ```bash
   npm run dev
   ```

Na inicialização, o backend prepara o administrador inicial com os valores de `ADMIN_EMAIL` e `ADMIN_PASSWORD`, caso essa conta ainda não exista. Se a coleção de produtos estiver vazia, são inseridos produtos demonstrativos.

### Frontend

1. Abra outro terminal na pasta `frontend`.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie o arquivo `.env` com:

   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Inicie a aplicação:

   ```bash
   npm run dev
   ```

## Rotas principais da API

| Método | Rota | Finalidade |
|---|---|---|
| GET | `/api/health` | Verificar se a API está ativa |
| POST | `/api/auth/login` | Autenticar administrador |
| GET | `/api/auth/me` | Consultar a sessão autenticada |
| GET | `/api/products` | Listar produtos ativos |
| GET | `/api/products/manage` | Listar produtos no painel administrativo |
| POST | `/api/products` | Cadastrar produto |
| PUT | `/api/products/:id` | Atualizar produto |
| DELETE | `/api/products/:id` | Excluir produto |

As rotas de gerenciamento de produtos exigem autenticação e permissão administrativa.

## Deploy e variáveis de ambiente

### Railway — Backend
- Diretório raiz do serviço: `backend`.
- Comando de instalação: `npm install`.
- Comando de inicialização: `npm start`.
- Configure `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` e `CLIENT_URL` nas variáveis de ambiente do serviço.
- O valor de `CLIENT_URL` deve corresponder ao domínio do frontend autorizado.
- A aplicação utiliza `process.env.PORT`, conforme a porta disponibilizada pela Railway.

### Vercel — Frontend
- Diretório raiz: `frontend`.
- Framework: Vite.
- Comando de build: `npm run build`.
- Diretório de saída: `dist`.
- Variável de ambiente: `VITE_API_URL=https://tijolonobre-production.up.railway.app/api`.

### MongoDB Atlas
O banco de dados é hospedado no MongoDB Atlas. A URI de conexão é configurada como variável privada na Railway e não deve ser publicada no repositório.

## Uso da Inteligência Artificial

A IA foi utilizada como ferramenta de apoio ao desenvolvimento, ajudando na estruturação do projeto, criação e revisão de código, integração entre frontend e backend e identificação de erros durante a publicação.

### Exemplos de prompts utilizados

**1. Estrutura inicial e integração Full Stack**

> “Crie a estrutura de uma aplicação Full Stack com React no frontend, Node.js e Express no backend e MongoDB como banco de dados. Implemente autenticação administrativa e rotas para cadastro e listagem de produtos.”

**Como a IA ajudou:** auxiliou na organização das pastas, criação das rotas da API, modelos do banco e comunicação entre o React e o backend.

**2. Diagnóstico de erro de integração e CORS**

> “Analise o erro de CORS entre o frontend hospedado na Vercel e a API hospedada na Railway. Ajuste a configuração do Express para autorizar o domínio correto e permitir as requisições necessárias.”

**Como a IA ajudou:** orientou a investigação da comunicação entre os domínios publicados e apoiou o ajuste das permissões CORS e do endereço da API.

**3. Upload e armazenamento de imagens dos produtos**

> “Adicione ao painel administrativo a opção de selecionar uma imagem do computador, mostrar uma prévia e salvar a imagem junto com os dados do produto no MongoDB. Ajuste também o limite de tamanho das requisições.”

**Como a IA ajudou:** apoiou a implementação da seleção de arquivos, pré-visualização, envio da imagem em Base64 e validação do tamanho permitido.

## Segurança

- Não envie arquivos `.env`, senhas, tokens JWT ou strings de conexão para o GitHub.
- Mantenha as credenciais nas variáveis de ambiente dos serviços.
- O acesso administrativo é protegido por autenticação e autorização no backend.
- A chave JWT deve ser forte e ter pelo menos 32 caracteres.

---

**Projeto acadêmico — Desenvolvimento Full Stack Assistido por IA.**

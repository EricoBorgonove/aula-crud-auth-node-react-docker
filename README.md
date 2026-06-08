# Aula CRUD de Usuários + Login com Node, React, Vite, PostgreSQL e Docker

Projeto didático de uma aplicação full stack com **CRUD de usuários**, **cadastro**, **login**, **autenticação JWT**, **rota protegida**, **validações**, **tratamento de erros**, **estrutura em camadas** e execução completa com **Docker Compose**.

A proposta deste projeto é mostrar, de forma simples e prática, como acontece a integração entre **front-end**, **back-end** e **banco de dados** em uma aplicação web moderna.

O projeto foi pensado para uso em aula, permitindo que os alunos acompanhem o caminho completo de uma requisição: da tela em React, passando pela API em Node/Express, até chegar ao PostgreSQL.

---

## Nome sugerido para o repositório

```text
aula-crud-auth-node-react-docker
```

---

## Descrição curta para o GitHub

```text
Projeto didático de CRUD de usuários com login, autenticação JWT, React, Node.js, PostgreSQL e Docker.
```

---

## Tecnologias utilizadas

### Front-end

- React
- Vite
- React Router DOM
- CSS simples
- Fetch API
- LocalStorage

### Back-end

- Node.js
- Express
- PostgreSQL com biblioteca `pg`
- JWT com `jsonwebtoken`
- Criptografia de senha com `bcryptjs`
- Validação com `zod`
- CORS
- Dotenv
- Nodemon

### Infraestrutura

- Docker
- Docker Compose
- PostgreSQL em container
- API em container
- Frontend em container

---

## O que o projeto demonstra

- Criação de usuário
- Login com e-mail e senha
- Criptografia de senha com bcrypt
- Geração de token JWT
- Proteção de rotas no back-end
- Proteção de páginas no front-end
- CRUD de usuários
- Validação de dados de entrada
- Tratamento centralizado de erros
- Comunicação entre React e API Node
- Integração com PostgreSQL
- Execução completa com Docker Compose
- Uso de portas alternativas para evitar conflito com outros projetos

---

## Portas usadas no projeto

Este projeto usa portas diferentes das mais comuns para evitar conflito com outras aplicações que possam estar rodando na máquina do professor ou dos alunos.

| Serviço | Porta na máquina | Porta dentro do container | URL ou acesso |
|---|---:|---:|---|
| Frontend React/Vite | `5179` | `5173` | `http://localhost:5179` |
| API Node/Express | `3337` | `3337` | `http://localhost:3337` |
| PostgreSQL | `5547` | `5432` | `localhost:5547` |

---

## Explicação das portas

### Frontend

```text
http://localhost:5179
```

No Docker Compose, o frontend está configurado assim:

```yaml
ports:
  - "5179:5173"
```

Isso significa:

```text
5179 = porta acessada no navegador da sua máquina
5173 = porta usada pelo Vite dentro do container
```

O Vite normalmente usa a porta `5173`, mas neste projeto a porta externa foi alterada para `5179` para evitar conflito com outros projetos Vite.

---

### API

```text
http://localhost:3337
```

No Docker Compose, a API está configurada assim:

```yaml
ports:
  - "3337:3337"
```

Isso significa:

```text
3337 = porta acessada na sua máquina
3337 = porta usada pelo Express dentro do container
```

A API foi colocada na porta `3337` para evitar conflito com projetos que normalmente usam `3000`, `3001`, `3333` ou `5000`.

---

### Banco PostgreSQL

```text
localhost:5547
```

No Docker Compose, o banco está configurado assim:

```yaml
ports:
  - "5547:5432"
```

Isso significa:

```text
5547 = porta acessada pela sua máquina
5432 = porta padrão do PostgreSQL dentro do container
```

O PostgreSQL normalmente usa a porta `5432`. Neste projeto, a porta externa foi alterada para `5547` para evitar conflito caso o aluno já tenha PostgreSQL instalado na máquina.

---

## Atenção sobre localhost dentro do Docker

Dentro do Docker, a API **não acessa o banco usando `localhost`**.

Ela acessa usando o nome do serviço:

```text
DB_HOST=db
```

Isso acontece porque `db` é o nome do serviço do PostgreSQL no `docker-compose.yml`.

Dentro da rede do Docker Compose, os containers se comunicam pelo nome do serviço.

Portanto:

```text
Da sua máquina para o banco: localhost:5547
Da API para o banco dentro do Docker: db:5432
```

Essa é uma diferença importante para explicar em aula:

```text
localhost dentro de um container aponta para o próprio container, não para a máquina do professor ou do aluno.
```

---

## Variáveis de ambiente usadas

### API

No `docker-compose.yml`, a API recebe:

```env
PORT=3337
DB_HOST=db
DB_PORT=5432
DB_NAME=aula_auth_db
DB_USER=aulauser
DB_PASSWORD=aulapass
JWT_SECRET=segredo_didatico_mude_em_producao
JWT_EXPIRES_IN=1d
FRONTEND_URL=http://localhost:5179
```

Explicação:

| Variável | Função |
|---|---|
| `PORT` | Porta em que a API Express roda dentro do container. |
| `DB_HOST` | Nome do serviço do banco dentro do Docker Compose. |
| `DB_PORT` | Porta interna do PostgreSQL dentro do container. |
| `DB_NAME` | Nome do banco de dados. |
| `DB_USER` | Usuário do banco. |
| `DB_PASSWORD` | Senha do banco. |
| `JWT_SECRET` | Chave usada para assinar o token JWT. |
| `JWT_EXPIRES_IN` | Tempo de validade do token. |
| `FRONTEND_URL` | Endereço do frontend liberado no CORS. |

---

### Frontend

No `docker-compose.yml`, o frontend recebe:

```env
VITE_API_URL=http://localhost:3337
```

Essa variável informa ao React qual é o endereço da API.

No projeto, ela é usada em:

```text
frontend/src/api/api.js
```

---

## Estrutura do projeto

```text
aula-crud-auth-docker/
├── docker-compose.yml
├── README.md
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/
│       │   ├── db.js
│       │   └── env.js
│       ├── database/
│       │   └── init.sql
│       ├── middlewares/
│       │   ├── asyncHandler.js
│       │   ├── authMiddleware.js
│       │   ├── errorMiddleware.js
│       │   ├── notFoundMiddleware.js
│       │   └── validateBody.js
│       ├── modules/
│       │   ├── auth/
│       │   │   ├── auth.controller.js
│       │   │   ├── auth.routes.js
│       │   │   ├── auth.service.js
│       │   │   └── auth.validator.js
│       │   └── users/
│       │       ├── user.controller.js
│       │       ├── user.repository.js
│       │       ├── user.routes.js
│       │       ├── user.service.js
│       │       └── user.validator.js
│       └── utils/
│           └── HttpError.js
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── api/
        │   └── api.js
        ├── components/
        │   ├── Input.jsx
        │   ├── Navbar.jsx
        │   └── ProtectedRoute.jsx
        ├── pages/
        │   ├── Dashboard.jsx
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   └── Users.jsx
        ├── App.jsx
        ├── main.jsx
        └── styles.css
```

---

## Como rodar o projeto

Na raiz do projeto, execute:

```bash
docker compose up --build
```

Depois acesse no navegador:

```text
http://localhost:5179
```

---

## Como parar o projeto

```bash
docker compose down
```

---

## Como apagar o banco e começar do zero

```bash
docker compose down -v
```

Esse comando remove também o volume do PostgreSQL. Ao subir novamente o projeto, o banco será recriado.

---

## Como subir novamente depois de apagar o banco

```bash
docker compose up --build
```

---

## Serviços no Docker

O projeto possui três serviços principais no `docker-compose.yml`:

| Serviço | Função | Porta externa | Porta interna |
|---|---|---:|---:|
| `frontend` | Interface React/Vite | `5179` | `5173` |
| `api` | Back-end Node/Express | `3337` | `3337` |
| `db` | Banco PostgreSQL | `5547` | `5432` |

---

## Banco de dados

O banco usado é PostgreSQL.

As credenciais didáticas configuradas no Docker Compose são:

```text
Banco: aula_auth_db
Usuário: aulauser
Senha: aulapass
Host pela máquina: localhost
Porta pela máquina: 5547
Host dentro do Docker: db
Porta dentro do Docker: 5432
```

---

## Tabela criada

O banco é inicializado pelo arquivo:

```text
backend/src/database/init.sql
```

A tabela principal é:

```sql
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(30) NOT NULL DEFAULT 'user',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

A senha do usuário não é salva em texto puro. O sistema salva apenas o hash da senha no campo:

```text
password_hash
```

---

## Rotas principais da API

A API roda em:

```text
http://localhost:3337
```

---

### Health check

```http
GET /health
```

URL completa:

```text
http://localhost:3337/health
```

Rota simples para verificar se a API está funcionando.

---

### Criar usuário

```http
POST /api/users
Content-Type: application/json

{
  "name": "Maria Silva",
  "email": "maria@email.com",
  "password": "123456"
}
```

URL completa:

```text
http://localhost:3337/api/users
```

Essa rota é pública, pois o usuário ainda não está logado no momento do cadastro.

---

### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "maria@email.com",
  "password": "123456"
}
```

URL completa:

```text
http://localhost:3337/api/auth/login
```

Se o e-mail e a senha estiverem corretos, a API retorna um token JWT.

---

### Perfil logado

```http
GET /api/auth/me
Authorization: Bearer SEU_TOKEN
```

URL completa:

```text
http://localhost:3337/api/auth/me
```

Retorna os dados do usuário autenticado.

---

### Rota protegida simples

```http
GET /api/private/message
Authorization: Bearer SEU_TOKEN
```

URL completa:

```text
http://localhost:3337/api/private/message
```

Rota criada para demonstrar, de forma simples, como funciona uma rota protegida por token.

---

### CRUD de usuários protegido

```http
GET /api/users
GET /api/users/:id
PUT /api/users/:id
DELETE /api/users/:id
```

URLs completas:

```text
GET    http://localhost:3337/api/users
GET    http://localhost:3337/api/users/1
PUT    http://localhost:3337/api/users/1
DELETE http://localhost:3337/api/users/1
```

Essas rotas exigem autenticação. Para acessá-las, é necessário enviar o token JWT no cabeçalho `Authorization`.

---

## Exemplos com curl

### Criar usuário

```bash
curl -X POST http://localhost:3337/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Maria Silva","email":"maria@email.com","password":"123456"}'
```

---

### Fazer login

```bash
curl -X POST http://localhost:3337/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"maria@email.com","password":"123456"}'
```

---

### Acessar rota protegida

```bash
curl http://localhost:3337/api/private/message \
  -H "Authorization: Bearer COLE_AQUI_O_TOKEN"
```

---

### Listar usuários logado

```bash
curl http://localhost:3337/api/users \
  -H "Authorization: Bearer COLE_AQUI_O_TOKEN"
```

---

## Camadas do backend

O back-end foi organizado em camadas para facilitar a leitura, a manutenção e o ensino do projeto.

### `routes`

Define as URLs da API.

Exemplo:

```text
POST /api/users
GET /api/users
POST /api/auth/login
```

A rota não deve conter regra de negócio. Ela apenas conecta uma URL a um controller.

---

### `controllers`

Recebem a requisição e devolvem a resposta HTTP.

O controller trabalha com:

```text
req
res
status code
json de resposta
```

---

### `services`

Aplicam as regras de negócio.

Exemplos:

```text
verificar se e-mail já existe;
criptografar senha;
comparar senha no login;
gerar token JWT;
verificar se usuário existe antes de editar ou excluir.
```

---

### `repositories`

Conversam diretamente com o banco de dados.

Neste projeto, o repository usa SQL direto com a biblioteca `pg`.

Exemplos:

```text
SELECT
INSERT
UPDATE
DELETE
```

---

### `validators`

Validam os dados de entrada usando Zod.

Exemplos:

```text
nome obrigatório;
e-mail válido;
senha mínima;
campos obrigatórios;
campos opcionais na atualização.
```

---

### `middlewares`

Interceptam a requisição antes ou depois dos controllers.

Neste projeto, existem middlewares para:

```text
validar corpo da requisição;
validar token JWT;
capturar erros assíncronos;
tratar erros globais;
tratar rotas inexistentes.
```

---

## Fluxo da criação de usuário

1. Usuário preenche o formulário no React.
2. Frontend envia uma requisição `POST /api/users` para `http://localhost:3337`.
3. Backend recebe a requisição no Express.
4. Middleware de validação valida os dados com Zod.
5. Controller recebe a requisição validada.
6. Service verifica se o e-mail já está cadastrado.
7. Service criptografa a senha com bcrypt.
8. Repository salva o usuário no PostgreSQL.
9. PostgreSQL grava os dados na tabela `users`.
10. API retorna status `201 Created`.
11. Frontend exibe a mensagem de sucesso.

---

## Fluxo da autenticação

1. Usuário cria conta.
2. Senha é criptografada com bcrypt.
3. Usuário faz login pelo frontend.
4. Frontend envia `POST /api/auth/login` para `http://localhost:3337`.
5. API busca o usuário pelo e-mail.
6. API compara a senha enviada com o hash salvo no banco.
7. API gera um token JWT.
8. Frontend salva o token no `localStorage`.
9. Rotas protegidas enviam o token no cabeçalho `Authorization`.
10. Backend valida o token antes de permitir acesso.

---

## Fluxo de uma rota protegida

1. Usuário acessa uma página protegida no React em `http://localhost:5179`.
2. Frontend busca o token salvo no `localStorage`.
3. Frontend envia uma requisição para a API em `http://localhost:3337`.
4. O token é enviado no cabeçalho da requisição.
5. Middleware de autenticação valida o token no back-end.
6. Se o token for válido, a rota é liberada.
7. Se o token estiver ausente ou inválido, a API retorna erro `401 Unauthorized`.

Exemplo de cabeçalho enviado:

```http
Authorization: Bearer SEU_TOKEN
```

---

## Validações implementadas

O projeto utiliza Zod para validar os dados enviados para a API.

Exemplos de validações:

- Nome obrigatório.
- Nome com tamanho mínimo.
- Nome com tamanho máximo.
- E-mail em formato válido.
- E-mail com tamanho máximo.
- Senha obrigatória.
- Senha com tamanho mínimo.
- Senha com tamanho máximo.
- Impedimento de e-mail duplicado.
- Validação de campos na atualização do usuário.

Quando os dados são inválidos, a API retorna erro `400 Bad Request` com uma mensagem explicativa.

---

## Status HTTP trabalhados

O projeto permite demonstrar vários status HTTP importantes:

| Status | Nome | Quando acontece no projeto |
|---:|---|---|
| `200` | OK | Login realizado, usuário listado, rota protegida acessada. |
| `201` | Created | Usuário criado com sucesso. |
| `400` | Bad Request | Dados inválidos enviados para a API. |
| `401` | Unauthorized | Login incorreto, token ausente ou token inválido. |
| `404` | Not Found | Usuário não encontrado ou rota inexistente. |
| `409` | Conflict | E-mail já cadastrado. |
| `500` | Internal Server Error | Erro inesperado no servidor. |

---

## Decisões de arquitetura

### 1. Back-end em camadas

O projeto separa responsabilidades para evitar que tudo fique dentro das rotas.

Fluxo usado:

```text
routes -> controllers -> services -> repositories -> banco de dados
```

---

### 2. SQL direto em vez de ORM

Foi usado SQL direto com a biblioteca `pg`.

Essa escolha foi didática, pois permite que o aluno veja claramente comandos como:

```text
SELECT
INSERT
UPDATE
DELETE
```

Em uma aula inicial, um ORM poderia esconder detalhes importantes do funcionamento do banco.

---

### 3. JWT para autenticação

JWT foi usado por ser simples de demonstrar em aula.

Ele permite explicar:

```text
login;
token;
Authorization Bearer;
rota protegida;
middleware de autenticação.
```

---

### 4. LocalStorage no frontend

O token é salvo no `localStorage` para facilitar a visualização durante a aula.

Em produção, seria importante discutir alternativas mais seguras, como cookies HTTP-only.

---

### 5. Docker Compose

O Docker Compose foi usado para padronizar o ambiente.

Isso evita problemas como:

```text
funciona na máquina do professor, mas não funciona na máquina do aluno.
```

Com Docker, todos rodam:

```text
mesma versão de Node;
mesmo PostgreSQL;
mesma configuração de portas;
mesmo ambiente de execução.
```

---

## Comandos úteis do Docker

### Subir tudo

```bash
docker compose up --build
```

### Subir em segundo plano

```bash
docker compose up -d --build
```

### Parar os containers

```bash
docker compose down
```

### Parar e apagar o banco

```bash
docker compose down -v
```

### Ver containers rodando

```bash
docker ps
```

### Ver logs da API

```bash
docker compose logs api
```

### Ver logs do frontend

```bash
docker compose logs frontend
```

### Ver logs do banco

```bash
docker compose logs db
```

### Entrar no container da API

```bash
docker compose exec api sh
```

### Entrar no banco pelo container

```bash
docker compose exec db psql -U aulauser -d aula_auth_db
```

---

## Roteiro sugerido para aula

1. Explicar o problema: cadastro, login e área logada.
2. Apresentar as portas usadas: `5179`, `3337` e `5547`.
3. Explicar a diferença entre porta externa e porta interna do container.
4. Apresentar a estrutura de pastas.
5. Subir o projeto com Docker Compose.
6. Acessar o frontend em `http://localhost:5179`.
7. Testar a API em `http://localhost:3337/health`.
8. Mostrar o banco PostgreSQL na porta `5547`.
9. Explicar o back-end em camadas.
10. Criar usuário pelo front-end.
11. Fazer login e analisar o token JWT.
12. Acessar rota protegida.
13. Mostrar o CRUD de usuários.
14. Testar erros de validação e status HTTP.
15. Explicar o fluxo completo entre React, Node, Express e PostgreSQL.

---

## Resumo visual do fluxo

```text
Navegador
  ↓
React/Vite - http://localhost:5179
  ↓
Fetch API
  ↓
Node/Express - http://localhost:3337
  ↓
Routes
  ↓
Controllers
  ↓
Services
  ↓
Repositories
  ↓
PostgreSQL - db:5432 dentro do Docker
  ↓
PostgreSQL - localhost:5547 pela máquina
```

---

## Observação importante

Este projeto tem finalidade didática. Para uso em produção, seria necessário evoluir alguns pontos, como:

- uso de variáveis secretas mais seguras;
- refresh token;
- controle de permissões por perfil;
- testes automatizados;
- logs estruturados;
- política mais robusta de segurança para armazenamento de tokens;
- HTTPS;
- migrations;
- documentação com Swagger/OpenAPI;
- validação mais forte de senha;
- proteção contra ataques de força bruta.

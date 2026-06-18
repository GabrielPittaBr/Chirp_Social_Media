# Chirp — Rede Social Minimalista

![GitHub repo size](https://img.shields.io/github/repo-size/GabrielPittaBr/chirp_social_media?style=for-the-badge&color=8A2BE2)
![Node.js Version](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express Version](https://img.shields.io/badge/Express-5.x-000000?style=for-the-badge&logo=express&logoColor=white)

Uma rede social minimalista inspirada no Twitter, desenvolvida com arquitetura **MVC (Model-View-Controller)** em Node.js. O sistema permite registro de usuários, autenticação via sessões HTTP e interações sociais completas — postagens, curtidas e comentários — tudo com uma interface server-side renderizada em EJS.

---

## 🖼️ Demonstração

![Tela de Login do Chirp](https://res.cloudinary.com/do3wgxuwp/image/upload/v1781791980/Captura_de_tela_2026-06-18_111138_gks3ar.png)

---

## 🛠️ Stack Tecnológica

O projeto foi construído utilizando as seguintes ferramentas:

<div align="center">
  <img src="https://res.cloudinary.com/do3wgxuwp/image/upload/v1781791962/nodejs-new-pantone-black_bcz9xu.png" alt="Node.js" height="60" />
  &nbsp;&nbsp;&nbsp;
  <img src="https://res.cloudinary.com/do3wgxuwp/image/upload/v1781792184/express-js-logo-png_seeklogo-339850_xuxjlr.png" alt="Express.js" height="60" />
</div>

<br/>

* **Runtime:** Node.js (v24.x+)
* **Framework Web:** Express 5.x
* **Template Engine:** EJS (Embedded JavaScript)
* **Autenticação:** Express-Session (sessões HTTP com cookies)
* **Parsing:** cookie-parser
* **Arquitetura:** MVC (Model-View-Controller)
* **Armazenamento:** In-Memory (arrays em memória para fins didáticos)

---

## ✨ Funcionalidades Principais

- [x] **Registro de Usuários:** Cadastro com nome, e-mail e senha com validação de campos e confirmação de senha.
- [x] **Login & Logout:** Autenticação stateful com gerenciamento de sessão via `express-session`.
- [x] **Proteção de Rotas:** Middleware de autenticação que impede o acesso ao feed sem sessão ativa.
- [x] **Feed de Postagens:** Timeline com listagem de todos os "chirps" em ordem cronológica inversa.
- [x] **Criação de Posts:** Publicação de mensagens curtas vinculadas ao usuário autenticado.
- [x] **Sistema de Curtidas:** Incremento do contador de likes em qualquer postagem do feed.
- [x] **Comentários:** Adição de comentários textuais em postagens de qualquer usuário.
- [x] **Exclusão de Posts:** Remoção de postagens com verificação de autoria (somente o autor pode excluir).
- [x] **Cache-Control:** Header `no-store` para evitar que páginas autenticadas fiquem em cache do navegador.

---

## 📁 Estrutura de Arquivos

```
chirp_social_media/
├── app.js                          # Ponto de entrada — configuração do servidor Express
├── package.json                    # Dependências e scripts do projeto
├── README.md                       # Documentação do repositório (este arquivo)
├── public/                         # Arquivos estáticos (CSS, JS do cliente)
│   ├── css/
│   └── js/
└── src/
    ├── controllers/                # Camada Controller — lógica de interceptação HTTP
    │   ├── authController.js       # Login, registro e logout (documentado com JSDoc)
    │   └── homeController.js       # Feed, posts, likes, comentários (documentado com JSDoc)
    ├── middlewares/
    │   └── auth.js                 # Middleware de verificação de sessão ativa
    ├── models/                     # Camada Model — persistência e regras de dados
    │   └── userModels.js           # CRUD de usuários e postagens (documentado com JSDoc)
    ├── routes/                     # Definição de rotas do Express
    │   ├── authRoutes.js           # Rotas de autenticação (/login, /register, /logout)
    │   └── homeRoutes.js           # Rotas protegidas do feed (/, /post, /like, /comment, /delete)
    └── views/                      # Camada View — templates EJS
        ├── login.ejs               # Página de login
        ├── register.ejs            # Página de cadastro
        └── feed.ejs                # Página do feed principal
```

---

## 📦 Como Executar o Projeto

### 📋 Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:

* [Git](https://git-scm.com/)
* [Node.js](https://nodejs.org/) (Versão 18 ou superior)

### 🔧 Passos para Instalação

1. Clone este repositório para a sua máquina local:

```bash
git clone https://github.com/GabrielPittaBr/Autenticacao_e_Controle_de_Acesso_MVC_Express_Session.git
```

2. Navegue até o diretório do projeto:

```bash
cd Autenticacao_e_Controle_de_Acesso_MVC_Express_Session
```

3. Instale todas as dependências necessárias:

```bash
npm install
```

### 🚀 Inicialização

Para rodar a aplicação, execute o comando:

```bash
npm start
```

O servidor será iniciado e estará acessível em: **http://localhost:3000**

> **💡 Aviso:** A aplicação utiliza armazenamento em memória, portanto todos os dados (usuários e postagens) são reiniciados a cada vez que o servidor é reiniciado.

---

## 🗺️ Mapa de Rotas

| Método | Rota             | Autenticação | Descrição                            |
|--------|------------------|:------------:|--------------------------------------|
| GET    | `/login`         | ❌           | Renderiza a página de login          |
| POST   | `/login`         | ❌           | Processa autenticação do usuário     |
| GET    | `/register`      | ❌           | Renderiza a página de cadastro       |
| POST   | `/register`      | ❌           | Processa registro de novo usuário    |
| GET    | `/logout`        | ❌           | Encerra a sessão e redireciona       |
| GET    | `/`              | ✅           | Exibe o feed principal (timeline)    |
| POST   | `/post`          | ✅           | Cria uma nova postagem               |
| POST   | `/like/:id`      | ✅           | Registra curtida em uma postagem     |
| POST   | `/comment/:id`   | ✅           | Adiciona comentário em uma postagem  |
| POST   | `/delete/:id`    | ✅           | Exclui uma postagem (somente autor)  |

---

## 🔐 Configuração de Sessão

A sessão é configurada no arquivo `app.js` com os seguintes parâmetros:

| Parâmetro          | Valor             | Descrição                                        |
|--------------------|--------------------|--------------------------------------------------|
| `secret`           | `'chave-secreta'`  | Chave de assinatura do cookie de sessão           |
| `resave`           | `false`            | Não regravar sessões não modificadas              |
| `saveUninitialized`| `false`            | Não salvar sessões vazias (sem dados)             |
| `cookie.maxAge`    | `900000` (15 min)  | Tempo de vida do cookie de sessão                 |
| `cookie.httpOnly`  | `true`             | Impede acesso ao cookie via JavaScript do cliente |


---

## 📖 Documentação Interna (JSDoc)

O código-fonte possui documentação inline completa utilizando a sintaxe **JSDoc** nos seguintes arquivos:

- **`src/models/userModels.js`** — Tipagens (`@typedef`), parâmetros (`@param`), retornos (`@returns`), exceções (`@throws`) e exemplos (`@example`) para todas as funções de persistência.
- **`src/controllers/authController.js`** — Documentação dos métodos HTTP com tipagem do Express (`import('express').Request` / `Response`) para IntelliSense completo.
- **`src/controllers/homeController.js`** — Documentação dos métodos de CRUD do feed com mapeamento de `req.params`, `req.body` e `req.session`.

Para gerar a documentação HTML a partir do JSDoc, instale e execute:

```bash
npx jsdoc src/models/userModels.js src/controllers/*.js -d docs
```

---

## ✒️ Autor

* **Gabriel Pitta** — *Desenvolvimento Full Stack* — [GitHub](https://github.com/GabrielPittaBr)

---

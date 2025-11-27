# API de Gerenciamento de Tarefas (To-Do List)

API RESTful desenvolvida em Node.js para gerenciamento de tarefas e usuários. O projeto utiliza autenticação JWT, banco de dados MongoDB e segue a arquitetura MVC.

##  Tecnologias Utilizadas

- **Node.js** & **Express**: Framework web.
- **MongoDB** & **Mongoose**: Banco de dados NoSQL.
- **JWT (JSON Web Token)**: Autenticação e segurança.
- **Bcryptjs**: Hashing de senhas.
- **Jest** & **Supertest**: Testes Automatizados (Unitários e Integração).
- **Dotenv**: Gerenciamento de variáveis de ambiente.

##  Pré-requisitos

Antes de rodar o projeto, certifique-se de ter instalado:
- [Node.js](https://nodejs.org/) (v14 ou superior)
- [MongoDB](https://www.mongodb.com/try/download/community)
- [npm] (Node Package Manager)

##  Instalação e Configuração

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/seu-usuario/todo-api.git](https://github.com/seu-usuario/todo-api.git)
   cd todo-api

2. **Instale as dependências:**
    ```bash
    npm install

3. **Configuração de Variáveis de Ambiente**
    ```Crie um arquivo .env na raiz do projeto com as seguintes variáveis:

    # Variáveis de Ambiente
    PORT=3000
    MONGODB_URI=mongodb://localhost:27017/todo_api_db
    JWT_SECRET=sua_chave_secreta_muito_forte

    Nota: Altere MONGODB_URI para o endereço do seu banco de dados MongoDB e JWT_SECRET para uma chave secreta forte.

4. **Execução da API**
    ```bash
    node server.js
    # Ou, se preferir usar nodemon (instale globalmente: npm install -g nodemon)
    # nodemon server.js
    A API estará disponível em http://localhost:3000.

5. **Como Rodar os Testes** 
    ```bash
    npm test

6. **Integrantes do Grupo e Divisão de Tarefas**

    Nome    Função	Responsabilidade Principal

    / João Vitor /  / Dev Backend, QA /  / Configuração do Server, Banco de Dados, Auth e Testes Automatizados/.

    / Wellington Marcos /   / Dev Backend, QA /   / CRUD de Tarefas, Validações e Documentação/.
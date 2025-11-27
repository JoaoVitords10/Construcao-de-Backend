# Especificação OpenAPI (Swagger) - API de Tarefas

# Autenticação

    A autenticação é realizada via JWT (JSON Web Token). O token deve ser enviado no cabeçalho Authorization no formato Bearer <token>.

1. **Autenticação (Rotas Públicas)**
    Cria uma nova conta de usuário no sistema.

    - **URL:** `/api/auth/register`
    - **Método:** `POST`
    - **Auth:** Não requerida.

**Corpo da Requisição (JSON):**
    ```json
    Exemplo de Request:
            {
            "name": "João Silva",
            "email": "joao@email.com",
            "password": "senha123"
            }
**Resposta de Sucesso (201 Created):** 
{
    "_id": "64b5f...",
    "name": "João Silva",
    "email": "joao@email.com",
    "token": "eyJhbGciOiJIUzI1..."
}

2.   **Login de Usuário**
    Autentica um usuário existente e retorna o Token JWT.

    URL: /api/auth/login
    Método: POST
    Auth: Não requerida.
    Corpo da Requisição (JSON):

    {
    "email": "joao@email.com",
    "password": "senha123"
    }

**Resposta esperada: de Sucesso (200 OK): Login bem-sucedido.**
    {
    "_id": "64b5f...",
    "name": "João Silva",
    "email": "joao@email.com",
    "token": "eyJhbGciOiJIUzI1..."
    }

**Resposta de ERRO (401 Unauthorized)  E-mail ou senha inválidos.**
  
    {"message": "E-mail ou senha inválidos."}

3. **Gerenciamento de Tarefas (Rotas Protegidas)**

   -**Listar Tarefas**
    Retorna todas as tarefas pertencentes ao usuário logado.
    URL: /api/tasks
    Método: GET

    -**Resposta de Sucesso (200 OK):**
 
    {
        "_id": "64c91...",
        "title": "Estudar Node.js",
        "description": "Revisar conceitos de Middleware",
        "status": "pendente",
        "priority": "alta",
        "user": "64b5f...",
        "createdAt": "2023-11-20T10:00:00.000Z"
    }
    
    -**Resposta de ERRO (401 Unauthorized):**

        Token ausente ou invál
        {"message": "Não autorizado, sem token."}

4. **Criar Nova Tarefa**
    Cria uma nova tarefa para o usuário logado.
    URL: /api/tasks
    Método: POST

    _**Corpo da Requisição (JSON):**
   {
  "title": "Finalizar Documentação",
  "description": "Escrever o README e Swagger",
  "status": "em_andamento",
  "priority": "media"
    }

    **Resposta de Sucesso (201 Created):**
     Tarefa criada com sucesso.

        {"_id": "...", "title": "Finalizar Documentação", ...}

    **Resposta de ERRO (400 Bad Request)**
        Dados de entrada inválidos.
        
        {"errors": [{"msg": "O título da tarefa é obrigatório.", "param": "title", ...}]}

5. **Obter Tarefa por ID**

    Endpoint: GET /api/tasks/:id
    Descrição: Retorna uma tarefa específica pelo ID.
    Acesso: Privado
        **Respostas Esperadas:**
          (200 OK) Tarefa encontrada. {"_id": "...", "title": "Comprar Leite", ...}

   - **Possíveis Erros:**
    (404 Not Found): Tarefa não encontrada.
    (401 Unauthorized): Tarefa não pertence ao usuário.

6. **Atualizar Tarefa**

        Atualiza os dados de uma tarefa existente.
        URL: /api/tasks/:id
        Método: PUT
        Corpo da Requisição (JSON) - Campos opcionais:
        ```JSON 
                {
                "status": "concluida"
                }

       - **Resposta de Sucesso (200 OK):**   Tarefa atualizada com sucesso.
       - **Resposta de ERROR (404 Not Found)**  Tarefa não encontrada.

7. **Deletar Tarefa**

        Endpoint: DELETE /api/tasks/:id
        Descrição: Deleta uma tarefa específica.
        Acesso: Privado

         - **Resposta de Sucesso (200 OK)**  Tarefa deletada com sucesso.
        -**Resposta de ERROR (404 Not Found)** Tarefa não encontrada.
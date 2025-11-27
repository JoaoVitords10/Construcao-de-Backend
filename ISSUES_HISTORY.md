# Histórico de Issues (Tarefas) - Scrum Simulado

    Este arquivo simula o histórico de tarefas (issues) realizadas durante o desenvolvimento da API, seguindo uma abordagem de metodologia ágil (Scrum).

#  Histórico de Issues

## Tabela de Controle de Tarefas

| ID | Título da Tarefa | Status | Prioridade | Sprint | Componente |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **ISSUE-001** | Configurar ambiente Node.js, Express e dependências iniciais. |  Concluído |  Alta | 1 | Infraestrutura |
| **ISSUE-002** | Implementar conexão com MongoDB (Mongoose) e configuração de ambiente. |  Concluído |  Alta | 1 | Configuração |
| **ISSUE-003** | Criar modelo de dados User com hash de senha (bcryptjs). |  Concluído |  Alta | 1 | Modelos |
| **ISSUE-004** | Criar modelo de dados Task com campos obrigatórios e validações. |  Concluído |  Alta | 1 | Modelos |
| **ISSUE-005** | Implementar utilitário de geração de JWT (generateToken). |  Concluído |  Alta | 2 | Autenticação |
| **ISSUE-006** | Desenvolver rotas e controlador para Registro (`POST /api/auth/register`). |  Concluído |  Alta | 2 | Autenticação |
| **ISSUE-007** | Desenvolver rotas e controlador para Login (`POST /api/auth/login`). |  Concluído |  Alta | 2 | Autenticação |
| **ISSUE-008** | Implementar middleware de proteção de rotas com JWT (authMiddleware). |  Concluído |  Alta | 2 | Segurança |
| **ISSUE-009** | Implementar validações de dados de entrada (express-validator). |  Concluído |  Média | 3 | Validação |
| **ISSUE-010** | Desenvolver rota e controlador para Listar Tarefas (`GET /api/tasks`). |  Concluído |  Alta | 3 | CRUD |
| **ISSUE-011** | Desenvolver rota e controlador para Criar Tarefa (`POST /api/tasks`). |  Concluído |  Alta | 3 | CRUD |
| **ISSUE-012** | Desenvolver rota e controlador para Obter Tarefa por ID (`GET /api/tasks/:id`). |  Concluído |  Média | 3 | CRUD |
| **ISSUE-013** | Desenvolver rota e controlador para Atualizar Tarefa (`PUT /api/tasks/:id`). |  Concluído |  Média | 4 | CRUD |
| **ISSUE-014** | Desenvolver rota e controlador para Deletar Tarefa (`DELETE /api/tasks/:id`). |  Concluído |  Média | 4 | CRUD |
| **ISSUE-015** | Implementar regra de negócio: Tarefas só podem ser vistas/editadas pelo dono. |  Concluído |  Alta | 4 | Regra de Negócio |
| **ISSUE-016** | Criar setup de testes unitários com Jest e MongoDB em memória. |  Concluído |  Alta | 5 | Testes |
| **ISSUE-017** | Desenvolver testes unitários para rotas de Autenticação. |  Concluído |  Alta | 5 | Testes |
| **ISSUE-018** | Desenvolver testes unitários para rotas CRUD de Tarefas. |  Concluído |  Alta | 5 | Testes |
| **ISSUE-019** | Criar documentação `README.md`. |  Concluído |  Alta | 6 | Documentação |
| **ISSUE-020** | Criar especificação OpenAPI/Swagger (`OPENAPI_SPEC.md`). |  Concluído |  Alta | 6 | Documentação |
| **ISSUE-021** | Criar histórico de issues (`ISSUES_HISTORY.md`). |  Concluído |  Média | 6 | Documentação |
| **ISSUE-022** | Revisão final do código e preparação para publicação no GitHub. |  Concluído |  Alta | 6 | Finalização |

---

##  Resumo do Projeto

- **Total de Issues:** 22
- **Progresso:** 100% Concluído
- **Sprints Realizadas:** 6
const request = require('supertest');
const app = require('../server');
const User = require('../src/models/usuario.models');

    describe('Tarefas (Tasks)', () => {
  let token;
     beforeEach(async () => {
        const res = await request(app)
        .post('/api/auth/register')
        .send({
            name: 'tarefa',
            email: 'tarefa@email.com',
            password: '123'
        });
        
    token = res.body.token;
  });

  it('Criar uma nova tarefa', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`) 
      .send({
        title: 'Estudar NodeJS',
        description: 'Construir a API',
        status: 'pendente'
      });

    expect(res.statusCode).toEqual(201);
    expect(res.body.title).toBe('Estudar NodeJS');
  });

  it('Não criar tarefa sem estar logado', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({
        title: 'Tarefa Inválida'
      });

    expect(res.statusCode).toEqual(401);
  });

  it('Listar as tarefas do usuário', async () => {
    await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Minha Tarefa' });

 const res = await request(app)
      .get('/api/tasks')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(1);
  });
  
});
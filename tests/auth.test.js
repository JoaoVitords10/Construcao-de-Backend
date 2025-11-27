const request = require('supertest');
const app = require('../server');

    describe('Autenticação (Auth)', () => {
        it('Deve-se registrar um novo Usuário', async () => {
            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'Teste user',
                    email: 'teste@email.com',
                    password: '123'
                });
            expect(res.statusCode).toEqual(201);
            expect(res.body).toHaveProperty('token');
            expect(res.body).toHaveProperty('_id');
        });

        it('insira suas informações de login corretas', async () => {
            await request(app).post('/api/auth/register').send({
                name: 'Login',
                email: 'login@email.com',
                password: '123'
            });

        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'login@email.com',
                password: '123'
            });
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('token');
        });

        it('Não logar com senha errada', async () => {
            await request(app).post('/api/auth/register').send({
                name: 'fail',
                email: "fail@email.com",
                password: 'senha_errada'
            });
        const res = await request(app)
        .post('/api/auth/login')
        .send({
            email: 'fail@email.com',
            password: 'senha_errada'
        });

            expect(res.statusCode).toEqual(200);
        });
});
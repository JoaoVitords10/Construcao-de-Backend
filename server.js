require('dotenv').config();
const express = require('express');
const connectDB = require('./src/config/db');

const authRoutes = require('./src/routes/authRoutes');
const tarefaRoutes = require('./src/routes/tarefaRoutes'); 

const app = express();

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tasks', tarefaRoutes);

app.get('/', (req, res) => {
    res.send('API funcionando');
});

if (require.main === module) {
    connectDB();
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    });
}

module.exports = app;
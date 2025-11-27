const mongoose = require('mongoose');

const tarefaSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Adicione um título'],
        trim: true,
    },
    description: {
        type: String,
    },
    status: {
        type: String,
        enum: ['pendente', 'em_andamento', 'concluida'],
        default: 'pendente',
    },
    priority: {
        type: String,
        enum: ['baixa', 'media', 'alta'],
        default: 'baixa',
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario', 
        required: true,
    }
}, {
    timestamps: true
});

const Tarefa = mongoose.models.Tarefa || mongoose.model('Tarefa', tarefaSchema);
module.exports = Tarefa;
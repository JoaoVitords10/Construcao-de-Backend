const Tarefa = require('../models/tarefa');

const getTasks = async (req, res) => {
    try {
        const tarefas = await Tarefa.find({ user: req.user._id });
        res.json(tarefas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createTask = async (req, res) => {
    const { title, description, status, priority } = req.body;
    try {
        const tarefa = new Tarefa({
            title,
            description,
            status,
            priority,
            user: req.user._id,
        });
        const createdTarefa = await tarefa.save();
        res.status(201).json(createdTarefa);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getTaskById = async (req, res) => {
    try {
        const tarefa = await Tarefa.findById(req.params.id);
        if (!tarefa) return res.status(404).json({ message: 'Tarefa não encontrada' });
        
        if (tarefa.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Não autorizado' });
        }
        res.json(tarefa);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateTask = async (req, res) => {
    try {
        const tarefa = await Tarefa.findById(req.params.id);
        if (!tarefa) return res.status(404).json({ message: 'Tarefa não encontrada' });
        
        if (tarefa.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Não autorizado' });
        }

        tarefa.title = req.body.title || tarefa.title;
        tarefa.description = req.body.description || tarefa.description;
        tarefa.status = req.body.status || tarefa.status;
        tarefa.priority = req.body.priority || tarefa.priority;

        const updatedTarefa = await tarefa.save();
        res.json(updatedTarefa);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteTask = async (req, res) => {
    try {
        const tarefa = await Tarefa.findById(req.params.id);
        if (!tarefa) return res.status(404).json({ message: 'Tarefa não encontrada' });
        
        if (tarefa.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Não autorizado' });
        }

        await tarefa.deleteOne();
        res.json({ message: 'Tarefa removida' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getTasks, createTask, getTaskById, updateTask, deleteTask };
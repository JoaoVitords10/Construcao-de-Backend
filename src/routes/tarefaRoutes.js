const express = require('express');
const router = express.Router();
const {
    getTasks,
    createTask,
    getTaskById,
    updateTask,
    deleteTask
} = require('../controllers/tarefaController');
const { protect } = require('../middlewares/authMiddleware');
const { validateTask, handleValidationErrors } = require('../validation/tarefaValidation');

router.use(protect);

router.route('/')
    .get(getTasks)
    .post(validateTask, handleValidationErrors, createTask);

router.route('/:id')
    .get(getTaskById)
    .put(validateTask, handleValidationErrors, updateTask)
    .delete(deleteTask);

module.exports = router;
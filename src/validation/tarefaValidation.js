const { check, validationResult } = require('express-validator');

const validateTask = [
  check('title')
    .not()
    .isEmpty()
    .withMessage('Esse Titulo é obrigatório!'),
  
  check('status')
    .optional()
    .isIn(['pendente', 'em_andamento', 'concluida'])
    .withMessage('Status inválido. Use: pendente, em_andamento ou concluida'),
    
  check('priority')
    .optional()
    .isIn(['baixa', 'media', 'alta'])
    .withMessage('Prioridade inválida. Use: baixa, media ou alta'),
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = { validateTask, handleValidationErrors };
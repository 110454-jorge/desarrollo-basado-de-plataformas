const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productos.controller');
const { verificarToken } = require('../middlewares/authMiddleware');

// Rutas publicas
router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);

// Rutas protegidas
router.post('/', verificarToken, ctrl.create);
router.put('/:id', verificarToken, ctrl.update);
router.delete('/:id', verificarToken, ctrl.remove);

module.exports = router;

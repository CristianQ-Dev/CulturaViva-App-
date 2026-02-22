const express = require('express');
const router = express.Router();
const controller = require('../controllers/categoriaController');
const { verifyToken } = require('../middlewares/authMiddleware');

// 🟢 Rutas públicas (todos pueden ver categorías)
router.get('/', controller.getAllCategorias);
router.get('/:id', controller.getCategoriaById);

// 🔒 Solo admin puede crear, editar o eliminar categorías
router.post('/', verifyToken(['admin']), controller.createCategoria);
router.put('/:id', verifyToken(['admin']), controller.updateCategoria);
router.delete('/:id', verifyToken(['admin']), controller.deleteCategoria);

module.exports = router;

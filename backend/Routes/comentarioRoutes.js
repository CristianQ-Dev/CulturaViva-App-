const express = require('express');
const router = express.Router();
const controller = require('../controllers/comentarioController');
const {verifyToken} = require('../middlewares/authMiddleware');

// 🟢 Rutas públicas (cualquiera puede ver comentarios)
router.get('/', controller.getAllComentarios);
router.get('/:id', controller.getComentarioById);

// 🟡 Crear comentario → usuario, organizador o admin
router.post('/', verifyToken(['usuario', 'organizador', 'admin']), controller.createComentario);

// 🟠 Actualizar comentario → admin o el mismo usuario que lo creó
router.put('/:id', verifyToken(['usuario', 'organizador', 'admin']), controller.updateComentario);

// 🔴 Eliminar comentario → solo admin
router.delete('/:id', verifyToken(['admin']), controller.deleteComentario);

module.exports = router;

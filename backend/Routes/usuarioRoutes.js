const express = require('express');
const router = express.Router();
const controller = require('../controllers/usuarioController');
const {verifyToken} = require('../middlewares/authMiddleware');

// Ver todos los usuarios → SOLO ADMIN
router.get('/', verifyToken(['admin']), controller.getAllUsuarios);

// Ver un usuario por id → admin o el mismo usuario
router.get('/:id', verifyToken(['admin', 'usuario']), controller.getUsuarioById);

// Crear usuario → cualquiera (registro)
router.post('/', controller.createUsuario);

// Actualizar usuario → admin o el mismo usuario
router.put('/:id', verifyToken(['admin', 'usuario','organizador']), controller.updateUsuario);

// Eliminar usuario → admin o el mismo usuario
router.delete('/:id', verifyToken(['admin', 'usuario']), controller.deleteUsuario);

module.exports = router;

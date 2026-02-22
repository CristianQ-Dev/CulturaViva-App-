const express = require('express');
const router = express.Router();
const controller = require('../controllers/lugarController');
const { verifyToken } = require('../middlewares/authMiddleware');  // ← CORRECCIÓN

// 🟢 Rutas públicas (todos pueden ver lugares)
router.get('/', controller.getAllLugares);
router.get('/:id', controller.getLugarById);

// 🔒 Solo admin puede crear, editar o eliminar lugares
router.post('/', verifyToken(['admin']), controller.createLugar);
router.put('/:id', verifyToken(['admin']), controller.updateLugar);
router.delete('/:id', verifyToken(['admin']), controller.deleteLugar);

module.exports = router;

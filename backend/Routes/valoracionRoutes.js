const express = require('express');
const router = express.Router();
const controller = require('../controllers/valoracionController');
const { verifyToken } = require('../middlewares/authMiddleware');

// 🟢 Usuarios, organizadores y admin pueden ver valoraciones
router.get('/', controller.getAllValoraciones);
router.get('/:id', controller.getValoracionById);

// 🟢 Solo usuarios pueden crear valoraciones
router.post('/', verifyToken(['usuario']), controller.createValoracion);

// 🟡 Solo usuario dueño o admin pueden actualizar/eliminar
router.put('/:id', verifyToken(['usuario', 'admin']), controller.updateValoracion);
router.delete('/:id', verifyToken(['usuario', 'admin']), controller.deleteValoracion);

module.exports = router;

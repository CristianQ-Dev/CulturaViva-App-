const express = require('express');
const router = express.Router();
const controller = require('../controllers/asistenciaController');
const { verifyToken } = require('../middlewares/authMiddleware');

// 🟢 Solo ADMIN puede ver todas las asistencias
router.get('/', verifyToken(['admin']), controller.getAllAsistencias);

// 🟡 Obtener todas las asistencias de un usuario (usuario o admin)
router.get('/usuario/:usuario_id',
    verifyToken(['usuario', 'admin']),
    controller.getAsistenciasPorUsuario
);

// 🟡 Ver una asistencia específica
router.get('/:usuario_id/:evento_id', 
    verifyToken(['admin', 'organizador', 'usuario']),
    controller.getAsistencia
);

// 🟢 Crear asistencia
router.post('/', 
    verifyToken(['admin', 'usuario']), 
    controller.createAsistencia
);

// 🔴 Eliminar asistencia
router.delete('/:usuario_id/:evento_id', 
    verifyToken(['admin', 'usuario']),
    controller.deleteAsistencia
);

module.exports = router;

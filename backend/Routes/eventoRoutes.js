const express = require("express");
const router = express.Router();
const controller = require("../controllers/eventoController");
const {verifyToken} = require('../middlewares/authMiddleware');


// 🟢 Rutas públicas (cualquiera puede ver eventos)
router.get("/", controller.getAllEventos);
router.get("/:id", controller.getEventoById);

// 🔒 Rutas protegidas (solo admin y organizador pueden crear/editar/eliminar)
router.post("/", verifyToken(["admin", "organizador"]), controller.createEvento);
router.put("/:id", verifyToken(["admin", "organizador"]), controller.updateEvento);
router.delete("/:id", verifyToken(["admin", "organizador"]), controller.deleteEvento);

module.exports = router;

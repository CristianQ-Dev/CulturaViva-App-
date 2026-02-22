const pool = require('../config/database');

const valoracionController = {
    getAllValoraciones: async (req, res) => {
        try {
            const result = await pool.query(`
                SELECT v.*, u.nombre AS usuario, e.nombre AS evento
                FROM culturaviva.valoracion v
                JOIN culturaviva.usuario u ON v.usuario_id = u.usuario_id
                JOIN culturaviva.evento e ON v.evento_id = e.evento_id
                ORDER BY v.valoracion_id
            `);
            res.json(result.rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    getValoracionById: async (req, res) => {
        const id = req.params.id;
        try {
            const result = await pool.query(
                'SELECT * FROM culturaviva.valoracion WHERE valoracion_id = $1',
                [id]
            );
            if (result.rows.length === 0) {
                return res.status(404).json({ mensaje: 'Valoración no encontrada' });
            }
            res.json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    createValoracion: async (req, res) => {
        const { usuario_id, evento_id, puntuacion } = req.body;

        try {
            const result = await pool.query(
                `INSERT INTO culturaviva.valoracion (usuario_id, evento_id, puntuacion)
                 VALUES ($1, $2, $3)
                 RETURNING *`,
                [usuario_id, evento_id, puntuacion]
            );

            res.status(201).json(result.rows[0]);

        } catch (err) {
            if (err.code === "23505") {
                return res.status(400).json({ mensaje: "El usuario ya valoró este evento" });
            }
            res.status(500).json({ error: err.message });
        }
    },

    updateValoracion: async (req, res) => {
        const id = req.params.id;
        const { puntuacion } = req.body;

        try {
            // Traer la valoración
            const queryValoracion = await pool.query(
                `SELECT * FROM culturaviva.valoracion WHERE valoracion_id = $1`,
                [id]
            );

            if (queryValoracion.rows.length === 0) {
                return res.status(404).json({ mensaje: "Valoración no encontrada" });
            }

            const valoracion = queryValoracion.rows[0];

            // Validación: solo dueño o admin
            if (req.user.rol !== "admin" && req.user.usuario_id !== valoracion.usuario_id) {
                return res.status(403).json({
                    mensaje: "No puedes editar una valoración que no es tuya"
                });
            }

            // Actualizar
            const result = await pool.query(
                `UPDATE culturaviva.valoracion
                 SET puntuacion = $1
                 WHERE valoracion_id = $2
                 RETURNING *`,
                [puntuacion, id]
            );

            res.json(result.rows[0]);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    deleteValoracion: async (req, res) => {
        const id = req.params.id;

        try {
            // Traer valoración antes de eliminar
            const queryValoracion = await pool.query(
                `SELECT * FROM culturaviva.valoracion WHERE valoracion_id = $1`,
                [id]
            );

            if (queryValoracion.rows.length === 0) {
                return res.status(404).json({ mensaje: "Valoración no encontrada" });
            }

            const valoracion = queryValoracion.rows[0];

            // Validación: solo dueño o admin
            if (req.user.rol !== "admin" && req.user.usuario_id !== valoracion.usuario_id) {
                return res.status(403).json({
                    mensaje: "No puedes eliminar una valoración que no es tuya"
                });
            }

            await pool.query(
                `DELETE FROM culturaviva.valoracion WHERE valoracion_id = $1`,
                [id]
            );

            res.json({ mensaje: "Valoración eliminada exitosamente" });

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};

module.exports = valoracionController;

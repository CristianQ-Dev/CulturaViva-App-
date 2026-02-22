const pool = require('../config/database');

const eventoController = {
    getAllEventos: async (req, res) => {
        try {
            const result = await pool.query(`
                SELECT e.evento_id, e.nombre, e.fecha, e.descripcion,
                       u.nombre AS organizador,
                       c.nombre AS categoria, l.nombre AS lugar
                FROM culturaviva.evento e
                LEFT JOIN culturaviva.usuario u ON e.organizador_id = u.usuario_id
                LEFT JOIN culturaviva.categoria c ON e.categoria_id = c.categoria_id
                LEFT JOIN culturaviva.lugar l ON e.lugar_id = l.lugar_id
                ORDER BY e.evento_id;
            `);
            res.json(result.rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    getEventoById: async (req, res) => {
        const id = req.params.id;
        try {
            const result = await pool.query(`
                SELECT e.*, u.nombre AS organizador, c.nombre AS categoria, l.nombre AS lugar
                FROM culturaviva.evento e
                LEFT JOIN culturaviva.usuario u ON e.organizador_id = u.usuario_id
                LEFT JOIN culturaviva.categoria c ON e.categoria_id = c.categoria_id
                LEFT JOIN culturaviva.lugar l ON e.lugar_id = l.lugar_id
                WHERE e.evento_id = $1;
            `, [id]);
            if (result.rows.length === 0) {
                return res.status(404).json({ mensaje: 'Evento no encontrado' });
            }
            res.json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // 🔹 Aquí está la corrección
    createEvento: async (req, res) => {
        const { nombre, fecha, hora, descripcion, organizador_id, categoria_id, lugar_id } = req.body;
        try {
            const result = await pool.query(
                `INSERT INTO culturaviva.evento (nombre, fecha, hora, descripcion, organizador_id, categoria_id, lugar_id)
                 VALUES ($1, $2, $3, $4, $5, $6, $7)
                 RETURNING *;`,
                [nombre, fecha, hora, descripcion, organizador_id, categoria_id, lugar_id]
            );
            res.status(201).json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // 🔹 Y aquí también
    updateEvento: async (req, res) => {
        const id = req.params.id;
        const { nombre, fecha, hora, descripcion, organizador_id, categoria_id, lugar_id } = req.body;
        try {
            const result = await pool.query(
                `UPDATE culturaviva.evento
                 SET nombre=$1, fecha=$2, hora=$3, descripcion=$4, organizador_id=$5, categoria_id=$6, lugar_id=$7
                 WHERE evento_id=$8 RETURNING *;`,
                [nombre, fecha, hora, descripcion, organizador_id, categoria_id, lugar_id, id]
            );
            if (result.rowCount === 0) {
                return res.status(404).json({ mensaje: 'Evento no encontrado' });
            }
            res.json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    deleteEvento: async (req, res) => {
        const id = req.params.id;
        try {
            const result = await pool.query('DELETE FROM culturaviva.evento WHERE evento_id = $1', [id]);
            if (result.rowCount === 0) {
                return res.status(404).json({ mensaje: 'Evento no encontrado' });
            }
            res.json({ mensaje: 'Evento eliminado exitosamente' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};

module.exports = eventoController;

const pool = require('../config/database');

const lugarController = {
    getAllLugares: async (req, res) => {
        try {
            const result = await pool.query('SELECT * FROM culturaviva.lugar ORDER BY lugar_id');
            res.json(result.rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    getLugarById: async (req, res) => {
        const id = req.params.id;
        try {
            const result = await pool.query('SELECT * FROM culturaviva.lugar WHERE lugar_id = $1', [id]);
            if (result.rows.length === 0) {
                return res.status(404).json({ mensaje: 'Lugar no encontrado' });
            }
            res.json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    createLugar: async (req, res) => {
        const { nombre, direccion, ciudad, capacidad } = req.body;
        try {
            const result = await pool.query(
                'INSERT INTO culturaviva.lugar (nombre, direccion, ciudad, capacidad) VALUES ($1, $2, $3, $4) RETURNING *',
                [nombre, direccion, ciudad, capacidad]
            );
            res.status(201).json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    updateLugar: async (req, res) => {
        const id = req.params.id;
        const { nombre, direccion, ciudad, capacidad } = req.body;
        try {
            const result = await pool.query(
                'UPDATE culturaviva.lugar SET nombre=$1, direccion=$2, ciudad=$3, capacidad=$4 WHERE lugar_id=$5 RETURNING *',
                [nombre, direccion, ciudad, capacidad, id]
            );
            if (result.rowCount === 0) {
                return res.status(404).json({ mensaje: 'Lugar no encontrado' });
            }
            res.json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    deleteLugar: async (req, res) => {
        const id = req.params.id;
        try {
            const result = await pool.query('DELETE FROM culturaviva.lugar WHERE lugar_id = $1', [id]);
            if (result.rowCount === 0) {
                return res.status(404).json({ mensaje: 'Lugar no encontrado' });
            }
            res.json({ mensaje: 'Lugar eliminado exitosamente' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};

module.exports = lugarController;

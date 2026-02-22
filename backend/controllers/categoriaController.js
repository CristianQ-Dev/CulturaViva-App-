const pool = require('../config/database');

const categoriaController = {
    getAllCategorias: async (req, res) => {
        try {
            const result = await pool.query('SELECT * FROM culturaviva.categoria ORDER BY categoria_id');
            res.json(result.rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    getCategoriaById: async (req, res) => {
        const id = req.params.id;
        try {
            const result = await pool.query('SELECT * FROM culturaviva.categoria WHERE categoria_id = $1', [id]);
            if (result.rows.length === 0) {
                return res.status(404).json({ mensaje: 'Categoría no encontrada' });
            }
            res.json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    createCategoria: async (req, res) => {
        const { nombre, descripcion } = req.body;
        try {
            const result = await pool.query(
                'INSERT INTO culturaviva.categoria (nombre, descripcion) VALUES ($1, $2) RETURNING *',
                [nombre, descripcion]
            );
            res.status(201).json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    updateCategoria: async (req, res) => {
        const id = req.params.id;
        const { nombre, descripcion } = req.body;
        try {
            const result = await pool.query(
                'UPDATE culturaviva.categoria SET nombre = $1, descripcion = $2 WHERE categoria_id = $3 RETURNING *',
                [nombre, descripcion, id]
            );
            if (result.rowCount === 0) {
                return res.status(404).json({ mensaje: 'Categoría no encontrada' });
            }
            res.json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    deleteCategoria: async (req, res) => {
        const id = req.params.id;
        try {
            const result = await pool.query('DELETE FROM culturaviva.categoria WHERE categoria_id = $1', [id]);
            if (result.rowCount === 0) {
                return res.status(404).json({ mensaje: 'Categoría no encontrada' });
            }
            res.json({ mensaje: 'Categoría eliminada exitosamente' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};

module.exports = categoriaController;

const pool = require('../config/database');

const comentarioController = {
    getAllComentarios: async (req, res) => {
        try {
            const result = await pool.query(`
                SELECT c.*, u.nombre AS usuario, e.nombre AS evento
                FROM culturaviva.comentario c
                JOIN culturaviva.usuario u ON c.usuario_id = u.usuario_id
                JOIN culturaviva.evento e ON c.evento_id = e.evento_id
                ORDER BY c.comentario_id
            `);
            res.json(result.rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    getComentarioById: async (req, res) => {
        const id = req.params.id;
        try {
            const result = await pool.query('SELECT * FROM culturaviva.comentario WHERE comentario_id = $1', [id]);
            if (result.rows.length === 0) {
                return res.status(404).json({ mensaje: 'Comentario no encontrado' });
            }
            res.json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    createComentario: async (req, res) => {
        const { usuario_id, evento_id, texto } = req.body;
        try {
            const result = await pool.query(
                'INSERT INTO culturaviva.comentario (usuario_id, evento_id, texto) VALUES ($1, $2, $3) RETURNING *',
                [usuario_id, evento_id, texto]
            );
            res.status(201).json(result.rows[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

updateComentario: async (req, res) => {
    const id = req.params.id;
    const { texto } = req.body;

    try {
        // 1️⃣ Primero obtenemos el comentario
        const comentarioResult = await pool.query(
            'SELECT * FROM culturaviva.comentario WHERE comentario_id = $1',
            [id]
        );

        if (comentarioResult.rows.length === 0) {
            return res.status(404).json({ mensaje: 'Comentario no encontrado' });
        }

        const comentario = comentarioResult.rows[0];

        // 2️⃣ Validación de permisos
        if (req.user.rol !== "admin" && req.user.usuario_id !== comentario.usuario_id) {
            return res.status(403).json({
                mensaje: "No puedes editar un comentario que no es tuyo"
            });
        }

        // 3️⃣ Si es admin o dueño → actualiza
        const result = await pool.query(
            'UPDATE culturaviva.comentario SET texto = $1 WHERE comentario_id = $2 RETURNING *',
            [texto, id]
        );

        res.json(result.rows[0]);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
},

deleteComentario: async (req, res) => {
    const id = req.params.id;

    try {
        const result = await pool.query(
            'DELETE FROM culturaviva.comentario WHERE comentario_id = $1',
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ mensaje: 'Comentario no encontrado' });
        }

        res.json({ mensaje: 'Comentario eliminado exitosamente' });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
};

module.exports = comentarioController;

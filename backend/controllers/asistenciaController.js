const pool = require('../config/database');

const asistenciaController = {

    getAllAsistencias: async (req, res) => {
        try {
            const result = await pool.query(`
                SELECT a.*, u.nombre AS usuario, e.nombre AS evento
                FROM culturaviva.asistencia a
                JOIN culturaviva.usuario u ON a.usuario_id = u.usuario_id
                JOIN culturaviva.evento e ON a.evento_id = e.evento_id
                ORDER BY a.fecha_inscripcion DESC
            `);
            res.json(result.rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    getAsistencia: async (req, res) => {
        const { usuario_id, evento_id } = req.params;

        try {
            const result = await pool.query(
                'SELECT * FROM culturaviva.asistencia WHERE usuario_id=$1 AND evento_id=$2',
                [usuario_id, evento_id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({ mensaje: 'Registro de asistencia no encontrado' });
            }

            const asistencia = result.rows[0];

            // Validación de permisos
            if (req.user.rol === "usuario" && req.user.usuario_id != usuario_id) {
                return res.status(403).json({ mensaje: "No puedes ver asistencia de otro usuario" });
            }

            res.json(asistencia);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
   getAsistenciasPorUsuario: async (req, res) => {
    const { usuario_id } = req.params;

    try {
      // Validar permisos
      if (req.user.rol === "usuario" && req.user.usuario_id != usuario_id) {
        return res.status(403).json({ mensaje: "No puedes ver asistencias de otro usuario" });
      }

      const result = await pool.query(`
SELECT 
      a.usuario_id,
      a.evento_id,
      a.fecha_inscripcion,
      e.nombre AS evento,
      e.fecha,
      e.hora,
      c.nombre AS categoria_nombre,
      l.nombre AS lugar_nombre,
      l.direccion AS lugar_direccion
  FROM culturaviva.Asistencia a
  JOIN culturaviva.Evento e ON a.evento_id = e.evento_id
  JOIN culturaviva.Categoria c ON e.categoria_id = c.categoria_id
  JOIN culturaviva.Lugar l ON e.lugar_id = l.lugar_id
  WHERE a.usuario_id = $1
  ORDER BY a.fecha_inscripcion DESC;
`, [usuario_id]);

      res.json(result.rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },


    createAsistencia: async (req, res) => {
        const { usuario_id, evento_id } = req.body;

        try {
            if (req.user.rol === "usuario" && req.user.usuario_id != usuario_id) {
                return res.status(403).json({
                    mensaje: "Solo puedes inscribirte a eventos tú mismo"
                });
            }

            const result = await pool.query(
                'INSERT INTO culturaviva.asistencia (usuario_id, evento_id) VALUES ($1, $2) RETURNING *',
                [usuario_id, evento_id]
            );

            res.status(201).json(result.rows[0]);

        } catch (err) {
            if (err.code === '23505') {
                return res.status(400).json({ mensaje: 'Ya estás inscrito en este evento' });
            }
            res.status(500).json({ error: err.message });
        }
    },

    deleteAsistencia: async (req, res) => {
        const { usuario_id, evento_id } = req.params;

        try {
            if (req.user.rol === "usuario" && req.user.usuario_id != usuario_id) {
                return res.status(403).json({
                    mensaje: "Solo puedes cancelar tu propia asistencia"
                });
            }

            const result = await pool.query(
                'DELETE FROM culturaviva.asistencia WHERE usuario_id=$1 AND evento_id=$2',
                [usuario_id, evento_id]
            );

            if (result.rowCount === 0) {
                return res.status(404).json({ mensaje: 'Asistencia no encontrada' });
            }

            res.json({ mensaje: 'Asistencia eliminada exitosamente' });

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};

module.exports = asistenciaController;

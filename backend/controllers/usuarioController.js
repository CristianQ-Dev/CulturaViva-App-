const pool = require('../config/database');

const usuarioController = {

    getAllUsuarios: async (req, res) => {
        try {
            const result = await pool.query('SELECT * FROM culturaviva.Usuario');
            res.json(result.rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    getUsuarioById: async (req, res) => {
        try {
            const { id } = req.params;

            // Un usuario normal solo puede ver su propio perfil
            if (req.user.rol === 'usuario' && req.user.usuario_id != id) {
                return res.status(403).json({ mensaje: "No puedes ver a otro usuario" });
            }

            const result = await pool.query(
                'SELECT * FROM culturaviva.Usuario WHERE usuario_id = $1',
                [id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({ mensaje: "Usuario no encontrado" });
            }

            res.json(result.rows[0]);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    createUsuario: async (req, res) => {
        try {
            const { nombre, email, contrasena, ciudad, fecha_nacimiento, rol } = req.body;

            const result = await pool.query(
                `INSERT INTO culturaviva.Usuario 
                (nombre, email, contrasena, ciudad, fecha_nacimiento, rol)
                VALUES ($1, $2, $3, $4, $5, $6) 
                RETURNING *`,
                [nombre, email, contrasena, ciudad, fecha_nacimiento, rol || 'usuario']
            );

            res.status(201).json(result.rows[0]);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

updateUsuario: async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, ciudad, fecha_nacimiento, rol } = req.body;

    // Solo el usuario mismo o admin puede editar
    if (req.user.usuario_id !== Number(id) && req.user.rol !== 'admin') {
    return res.status(403).json({ mensaje: "No puedes editar a otro usuario" });
}


    // Traer valores actuales
    const result = await pool.query(
      'SELECT nombre, email, ciudad, fecha_nacimiento, rol FROM culturaviva.Usuario WHERE usuario_id=$1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    const current = result.rows[0];

    // Determinar nuevos valores: si vienen en req.body los usamos, si no, mantenemos los actuales
    const newNombre = nombre || current.nombre;
    const newEmail = email || current.email;
    const newCiudad = ciudad || current.ciudad;
    const newFecha = fecha_nacimiento || current.fecha_nacimiento;
    const newRol = (req.user.rol === "admin" && rol) ? rol : current.rol;

    await pool.query(
      `UPDATE culturaviva.Usuario
       SET nombre=$1, email=$2, ciudad=$3, fecha_nacimiento=$4, rol=$5
       WHERE usuario_id=$6`,
      [newNombre, newEmail, newCiudad, newFecha, newRol, id]
    );

    res.json({ mensaje: "Usuario actualizado correctamente" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
},



    deleteUsuario: async (req, res) => {
        try {
            const { id } = req.params;

            // Un usuario normal solo puede eliminarse a sí mismo
            if (req.user.rol === "usuario" && req.user.usuario_id != id) {
                return res.status(403).json({ mensaje: "No puedes eliminar a otro usuario" });
            }

            await pool.query(
                'DELETE FROM culturaviva.Usuario WHERE usuario_id = $1',
                [id]
            );

            res.json({ mensaje: "Usuario eliminado" });

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

};

module.exports = usuarioController;

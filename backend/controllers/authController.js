const pool = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Registro
const register = async (req, res) => {
  const { nombre, email, contrasena, ciudad, fecha_nacimiento, rol } = req.body;

  try {
    // Encriptar contraseña
    const hashed = await bcrypt.hash(contrasena, 10);

    const result = await pool.query(
      `INSERT INTO culturaviva.Usuario 
        (nombre, email, contrasena, ciudad, fecha_nacimiento, rol) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING usuario_id, nombre, email, rol`,
      [nombre, email, hashed, ciudad || null, fecha_nacimiento || null, rol || 'usuario']
    );

    res.status(201).json(result.rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login
const login = async (req, res) => {
  const { email, contrasena } = req.body; 
  try {
    const result = await pool.query(
      `SELECT * FROM culturaviva.Usuario WHERE email = $1`,
      [email]
    );

    if (result.rows.length === 0)
      return res.status(400).json({ mensaje: "Usuario no encontrado" });

    const user = result.rows[0];

    // Comparar contraseña
    const valid = await bcrypt.compare(contrasena, user.contrasena);
    if (!valid)
      return res.status(400).json({ mensaje: "Contraseña incorrecta" });

    // Crear token por 8 horas
    const token = jwt.sign(
      {
        usuario_id: user.usuario_id,
        email: user.email,
        rol: user.rol,
      },
      process.env.JWT_SECRET || "secretoTemporal",
      { expiresIn: "36h" }
    );

    res.json({
      token,
      usuario_id: user.usuario_id,
      rol: user.rol,
      nombre: user.nombre,
    });

  } catch (err) {
    console.error("Error en login:", err.message);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};

module.exports = { register, login };

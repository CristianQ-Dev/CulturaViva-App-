const { Pool } = require('pg');
require('dotenv').config();
const bcrypt = require('bcryptjs');

const pool = new Pool({
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});

const crear = async () => {
    try {
        const password = "admin1234"; // Contraseña del admin
        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            `INSERT INTO culturaviva.Usuario (nombre, email, contrasena, ciudad, fecha_nacimiento, rol)
             VALUES ('Cristian', 'cristian@gmail.com', $1, 'Cali', '1990-01-01', 'admin')
             RETURNING *`,
            [hashedPassword]
        );

        console.log("✅ Usuario administrador creado exitosamente:");
        console.log(result.rows[0]);

    } catch (error) {
        if (error.code === '23505') { // Código PostgreSQL para "duplicate key"
            console.error("⚠️ Error: El correo electrónico ya está registrado");
        } else {
            console.error("❌ Error al crear usuario:", error.message);
        }
    } finally {
        await pool.end(); // Cierra el pool al finalizar
    }
};

crear();

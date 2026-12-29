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
    const nombre = process.env.ADMIN_NOMBRE || 'Administrador';
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;
    const ciudad = process.env.ADMIN_CIUDAD || 'Cali';
    const fechaNacimiento = process.env.ADMIN_FECHA_NACIMIENTO || '1990-01-01';

    if (!email || !password) {
        console.error('❌ Define ADMIN_EMAIL y ADMIN_PASSWORD en backend/.env antes de ejecutar este script.');
        process.exit(1);
    }

    if (password.length < 8) {
        console.error('❌ ADMIN_PASSWORD debe tener al menos 8 caracteres.');
        process.exit(1);
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            `INSERT INTO culturaviva.Usuario (nombre, email, contrasena, ciudad, fecha_nacimiento, rol)
             VALUES ($1, $2, $3, $4, $5, 'admin')
             RETURNING usuario_id, nombre, email, rol`,
            [nombre, email, hashedPassword, ciudad, fechaNacimiento]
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

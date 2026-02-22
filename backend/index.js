const express = require('express');
const cors = require('cors'); // 👈 1️⃣ IMPORTANTE: importar cors
const app = express();
const PORT = 4000;
const morgan = require('morgan');

// Middleware para CORS y JSON
app.use(cors()); // 👈 2️⃣ Habilita CORS para aceptar peticiones desde React
app.use(express.json());
app.use(morgan('dev'));

// Importar rutas
const categoriaRoutes = require('./Routes/categoriaRoutes');
const lugarRoutes = require('./Routes/lugarRoutes');
const eventoRoutes = require('./Routes/eventoRoutes');
const authRoutes = require('./Routes/authRoutes');
const usuarioRoutes = require('./Routes/usuarioRoutes');
const comentarioRoutes = require('./Routes/comentarioRoutes');
const valoracionRoutes = require('./Routes/valoracionRoutes');
const asistenciaRoutes = require('./Routes/asistenciaRoutes');

// Usar las rutas
app.use('/categorias', categoriaRoutes);
app.use('/lugares', lugarRoutes);
app.use('/eventos', eventoRoutes);
app.use('/api/auth', authRoutes);
app.use('/usuarios', usuarioRoutes);
app.use('/comentarios', comentarioRoutes);
app.use('/valoraciones', valoracionRoutes);
app.use('/asistencias', asistenciaRoutes);

// Ruta principal
app.get('/', (req, res) => {
  res.send('🎭 Bienvenido a la API de CulturaVivaCali');
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
});

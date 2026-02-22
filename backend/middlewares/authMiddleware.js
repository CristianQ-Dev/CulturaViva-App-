const jwt = require('jsonwebtoken');
require('dotenv').config();

/**
 * Middleware para verificar el token y, opcionalmente, los roles permitidos.
 * @param {Array} rolesPermitidos - Lista de roles que pueden acceder (ej: ['admin', 'organizador'])
 */
const verifyToken = (rolesPermitidos = []) => {
  return (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
      return res.status(403).json({ mensaje: 'Token requerido' });
    }

    const token = authHeader.split(' ')[1]; // "Bearer <token>"
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({ mensaje: 'Token inválido o expirado' });
      }

      req.user = decoded; // Guarda los datos del usuario (rol, id, etc.)

      // Si se especifican roles, se verifica que el usuario tenga uno válido
      if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(decoded.rol)) {
        return res.status(403).json({ mensaje: 'Acceso denegado. No tienes permisos suficientes.' });
      }

      next();
    });
  };
};

module.exports = { verifyToken };



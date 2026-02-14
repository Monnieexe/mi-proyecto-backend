const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // Leer el token del header
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ msg: 'No hay token, permiso no válido' });
    }

    try {
        // Verificar el token
        const cifra = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET);
        req.user = cifra;
        next();
    } catch (error) {
        res.status(401).json({ msg: 'Token no válido' });
    }
};
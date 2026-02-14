const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        // Encriptar contraseña
        const hashPassword = await bcrypt.hash(password, 10);
        // Crear usuario en MySQL
        const user = await User.create({ nombre, email, password: hashPassword });
        res.status(201).json({ msg: 'Usuario creado exitosamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });

        if (!user) return res.status(404).json({ msg: 'Usuario no encontrado' });

        const passCorrecto = await bcrypt.compare(password, user.password);
        if (!passCorrecto) return res.status(400).json({ msg: 'Contraseña incorrecta' });

        // Crear Token
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
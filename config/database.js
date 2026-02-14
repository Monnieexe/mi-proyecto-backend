const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME, // Nombre de la base de datos
    process.env.DB_USER, // Usuario
    process.env.DB_PASS, // Contraseña
    {
        host: process.env.DB_HOST, // Host (IP o URL)
        dialect: 'mysql',
        port: process.env.DB_PORT || 3306,
        logging: false
    }
);

module.exports = sequelize;
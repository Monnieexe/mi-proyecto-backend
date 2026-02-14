const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

// Importar Modelos
require('./models/User');
require('./models/Product');

// Crear servidor
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Carpeta para el HTML del login

// Rutas
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/productos', require('./routes/productRoutes'));

const PORT = process.env.PORT || 3000;

// Arrancar servidor
async function main() {
    try {
        await sequelize.sync({ force: false });
        console.log('✅ Base de datos MySQL sincronizada');
        app.listen(PORT, () => {
            console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('❌ Error en base de datos:', error);
    }
}

main();
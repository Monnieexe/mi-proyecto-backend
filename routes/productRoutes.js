const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authMiddleware = require('../middleware/authMiddleware');

// Rutas públicas
router.get('/', productController.obtenerProductos);

// Rutas protegidas
router.post('/', authMiddleware, productController.crearProducto);

module.exports = router;
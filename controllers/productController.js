const Product = require('../models/Product');

exports.crearProducto = async (req, res) => {
    try {
        const nuevoProducto = await Product.create(req.body);
        res.status(201).json(nuevoProducto);
    } catch (error) {
        res.status(500).json({ error: 'Error al crear producto' });
    }
};

exports.obtenerProductos = async (req, res) => {
    try {
        const productos = await Product.findAll();
        res.json(productos);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener productos' });
    }
};
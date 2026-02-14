const productController = require('../controllers/productController');
const Product = require('../models/Product');
const httpMocks = require('node-mocks-http');

// Simulamos el modelo de Sequelize (Mock)
jest.mock('../models/Product');

describe('Product Controller - Crear Producto', () => {
    it('Debe retornar 201 y el producto creado', async () => {
        // Datos falsos de prueba
        const req = httpMocks.createRequest({
            method: 'POST',
            url: '/api/productos',
            body: { nombre: 'Laptop Gamer', precio: 1500, stock: 5 }
        });
        const res = httpMocks.createResponse();
        
        // Simulamos que Sequelize guarda exitosamente
        Product.create.mockResolvedValue(req.body);

        // Ejecutamos el controlador
        await productController.crearProducto(req, res);

        // Verificamos que la respuesta sea correcta
        expect(res.statusCode).toBe(201);
        expect(res._getJSONData()).toEqual(req.body);
    });
});
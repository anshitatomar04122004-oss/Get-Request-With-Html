const express = require('express');
const router = express.Router();
const productController = require('../Controllers/productController');

// GET all products
router.get('/', productController.getAllProducts);

// POST a new product
router.post('/', productController.addProduct);

// GET product by ID
router.get('/:id', productController.getProductById);

//Put request by id
router.put('/:id', productController.editProducts);

//DELETE a request
router.delete('/:id', productController.deleteProducts);


module.exports = router;
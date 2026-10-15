const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const {
  validate,
  idParamValidation,
  productCreateValidation,
  productUpdateValidation
} = require('../middleware/validate');

// GET /api/products - all products (supports query params)
router.get('/', productController.getAllProducts);

// GET /api/products/:id - single product
router.get('/:id', validate(idParamValidation), productController.getProductById);

// POST /api/products - create product
router.post('/', validate(productCreateValidation), productController.createProduct);

// PUT /api/products/:id - update product
router.put('/:id', validate(productUpdateValidation), productController.updateProduct);

// DELETE /api/products/:id - delete product
router.delete('/:id', validate(idParamValidation), productController.deleteProduct);

module.exports = router;

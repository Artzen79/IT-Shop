const express = require('express');
const router = express.Router();
const brandController = require('../controllers/brandController');
const {
  validate,
  idParamValidation,
  brandCreateValidation,
  brandUpdateValidation
} = require('../middleware/validate');

// GET /api/brands - all brands
router.get('/', brandController.getAllBrands);

// GET /api/brands/:id - single brand
router.get('/:id', validate(idParamValidation), brandController.getBrandById);

// POST /api/brands - create brand
router.post('/', validate(brandCreateValidation), brandController.createBrand);

// PUT /api/brands/:id - update brand
router.put('/:id', validate(brandUpdateValidation), brandController.updateBrand);

// DELETE /api/brands/:id - delete brand
router.delete('/:id', validate(idParamValidation), brandController.deleteBrand);

module.exports = router;

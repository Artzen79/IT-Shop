const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const {
  validate,
  idParamValidation,
  categoryCreateValidation,
  categoryUpdateValidation
} = require('../middleware/validate');

// GET /api/categories - all categories
router.get('/', categoryController.getAllCategories);

// GET /api/categories/:id - single category
router.get('/:id', validate(idParamValidation), categoryController.getCategoryById);

// POST /api/categories - create category
router.post('/', validate(categoryCreateValidation), categoryController.createCategory);

// PUT /api/categories/:id - update category
router.put('/:id', validate(categoryUpdateValidation), categoryController.updateCategory);

// DELETE /api/categories/:id - delete category
router.delete('/:id', validate(idParamValidation), categoryController.deleteCategory);

module.exports = router;

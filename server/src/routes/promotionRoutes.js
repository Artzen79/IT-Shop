const express = require('express');
const router = express.Router();
const promotionController = require('../controllers/promotionController');
const {
  validate,
  idParamValidation,
  promotionCreateValidation,
  promotionUpdateValidation
} = require('../middleware/validate');

// GET /api/promotions - all promotions (optionally filter by active)
router.get('/', promotionController.getAllPromotions);

// GET /api/promotions/:id - single promotion
router.get('/:id', validate(idParamValidation), promotionController.getPromotionById);

// POST /api/promotions - create promotion
router.post('/', validate(promotionCreateValidation), promotionController.createPromotion);

// PUT /api/promotions/:id - update promotion
router.put('/:id', validate(promotionUpdateValidation), promotionController.updatePromotion);

// DELETE /api/promotions/:id - delete promotion
router.delete('/:id', validate(idParamValidation), promotionController.deletePromotion);

module.exports = router;

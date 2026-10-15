const express = require('express');
const router = express.Router();
const bannerController = require('../controllers/bannerController');
const {
  validate,
  idParamValidation,
  bannerCreateValidation,
  bannerUpdateValidation
} = require('../middleware/validate');

// GET /api/banners - all banners (optionally filter by active)
router.get('/', bannerController.getAllBanners);

// GET /api/banners/:id - single banner
router.get('/:id', validate(idParamValidation), bannerController.getBannerById);

// POST /api/banners - create banner
router.post('/', validate(bannerCreateValidation), bannerController.createBanner);

// PUT /api/banners/:id - update banner
router.put('/:id', validate(bannerUpdateValidation), bannerController.updateBanner);

// DELETE /api/banners/:id - delete banner
router.delete('/:id', validate(idParamValidation), bannerController.deleteBanner);

module.exports = router;

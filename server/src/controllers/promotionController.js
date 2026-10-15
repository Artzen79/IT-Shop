const promotionService = require('../services/promotionService');

class PromotionController {
  /**
   * GET /api/promotions
   * Optionally filter by active
   */
  async getAllPromotions(req, res, next) {
    try {
      const promotions = await promotionService.getAllPromotions(req.query);
      return res.json(promotions);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * GET /api/promotions/:id
   */
  async getPromotionById(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const promotion = await promotionService.getPromotionById(id);
      if (!promotion) {
        return res.status(404).json({
          success: false,
          message: `Promotion with ID ${id} not found`
        });
      }
      return res.json(promotion);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * POST /api/promotions
   */
  async createPromotion(req, res, next) {
    try {
      const created = await promotionService.createPromotion(req.body);
      return res.status(201).json(created);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * PUT /api/promotions/:id
   */
  async updatePromotion(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const updated = await promotionService.updatePromotion(id, req.body);
      if (!updated) {
        return res.status(404).json({
          success: false,
          message: `Promotion with ID ${id} not found`
        });
      }
      return res.json(updated);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * DELETE /api/promotions/:id
   */
  async deletePromotion(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const deleted = await promotionService.deletePromotion(id);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: `Promotion with ID ${id} not found`
        });
      }
      return res.json({
        success: true,
        message: 'Promotion deleted successfully',
        id
      });
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new PromotionController();

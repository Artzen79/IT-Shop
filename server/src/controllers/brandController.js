const brandService = require('../services/brandService');

class BrandController {
  /**
   * GET /api/brands
   */
  async getAllBrands(req, res, next) {
    try {
      const brands = await brandService.getAllBrands();
      return res.json(brands);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * GET /api/brands/:id
   */
  async getBrandById(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const brand = await brandService.getBrandById(id);
      if (!brand) {
        return res.status(404).json({
          success: false,
          message: `Brand with ID ${id} not found`
        });
      }
      return res.json(brand);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * POST /api/brands
   */
  async createBrand(req, res, next) {
    try {
      const created = await brandService.createBrand(req.body);
      return res.status(201).json(created);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * PUT /api/brands/:id
   */
  async updateBrand(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const updated = await brandService.updateBrand(id, req.body);
      if (!updated) {
        return res.status(404).json({
          success: false,
          message: `Brand with ID ${id} not found`
        });
      }
      return res.json(updated);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * DELETE /api/brands/:id
   */
  async deleteBrand(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const deleted = await brandService.deleteBrand(id);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: `Brand with ID ${id} not found`
        });
      }
      return res.json({
        success: true,
        message: 'Brand deleted successfully',
        id
      });
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new BrandController();

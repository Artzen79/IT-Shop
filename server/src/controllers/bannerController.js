const bannerService = require('../services/bannerService');

class BannerController {
  /**
   * GET /api/banners
   * Optionally filter by active
   */
  async getAllBanners(req, res, next) {
    try {
      const banners = await bannerService.getAllBanners(req.query);
      return res.json(banners);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * GET /api/banners/:id
   */
  async getBannerById(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const banner = await bannerService.getBannerById(id);
      if (!banner) {
        return res.status(404).json({
          success: false,
          message: `Banner with ID ${id} not found`
        });
      }
      return res.json(banner);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * POST /api/banners
   */
  async createBanner(req, res, next) {
    try {
      const created = await bannerService.createBanner(req.body);
      return res.status(201).json(created);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * PUT /api/banners/:id
   */
  async updateBanner(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const updated = await bannerService.updateBanner(id, req.body);
      if (!updated) {
        return res.status(404).json({
          success: false,
          message: `Banner with ID ${id} not found`
        });
      }
      return res.json(updated);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * DELETE /api/banners/:id
   */
  async deleteBanner(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const deleted = await bannerService.deleteBanner(id);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: `Banner with ID ${id} not found`
        });
      }
      return res.json({
        success: true,
        message: 'Banner deleted successfully',
        id
      });
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new BannerController();

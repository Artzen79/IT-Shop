const categoryService = require('../services/categoryService');

class CategoryController {
  /**
   * GET /api/categories
   */
  async getAllCategories(req, res, next) {
    try {
      const categories = await categoryService.getAllCategories();
      return res.json(categories);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * GET /api/categories/:id
   */
  async getCategoryById(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const category = await categoryService.getCategoryById(id);
      if (!category) {
        return res.status(404).json({
          success: false,
          message: `Category with ID ${id} not found`
        });
      }
      return res.json(category);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * POST /api/categories
   */
  async createCategory(req, res, next) {
    try {
      const created = await categoryService.createCategory(req.body);
      return res.status(201).json(created);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * PUT /api/categories/:id
   */
  async updateCategory(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const updated = await categoryService.updateCategory(id, req.body);
      if (!updated) {
        return res.status(404).json({
          success: false,
          message: `Category with ID ${id} not found`
        });
      }
      return res.json(updated);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * DELETE /api/categories/:id
   */
  async deleteCategory(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const deleted = await categoryService.deleteCategory(id);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: `Category with ID ${id} not found`
        });
      }
      return res.json({
        success: true,
        message: 'Category deleted successfully',
        id
      });
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new CategoryController();

const productService = require('../services/productService');

class ProductController {
  /**
   * GET /api/products
   * Supports query filters: category, brand, search, sortBy, minPrice, maxPrice, minRating, page, perPage, featured, new, bestSeller
   */
  async getAllProducts(req, res, next) {
    try {
      const products = await productService.getAllProducts(req.query);
      return res.json(products);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * GET /api/products/:id
   */
  async getProductById(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const product = await productService.getProductById(id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product with ID ${id} not found`
        });
      }
      return res.json(product);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * POST /api/products
   */
  async createProduct(req, res, next) {
    try {
      const created = await productService.createProduct(req.body);
      return res.status(201).json(created);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * PUT /api/products/:id
   */
  async updateProduct(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const updated = await productService.updateProduct(id, req.body);
      if (!updated) {
        return res.status(404).json({
          success: false,
          message: `Product with ID ${id} not found`
        });
      }
      return res.json(updated);
    } catch (error) {
      return next(error);
    }
  }

  /**
   * DELETE /api/products/:id
   */
  async deleteProduct(req, res, next) {
    try {
      const id = parseInt(req.params.id, 10);
      const deleted = await productService.deleteProduct(id);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: `Product with ID ${id} not found`
        });
      }
      return res.json({
        success: true,
        message: 'Product deleted successfully',
        id
      });
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new ProductController();

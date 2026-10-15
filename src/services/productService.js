/**
 * Product Service
 * Handles all product-related data operations
 * Connected to Express.js API with PostgreSQL backend
 */

import api from './api'

class ProductService {
  constructor() {
    this.cache = new Map()
  }

  /**
   * Fetch all products with optional filters
   */
  async getAllProducts(params = {}) {
    const cacheKey = 'products_' + JSON.stringify(params)
    if (Object.keys(params).length === 0 && this.cache.has('products')) {
      return this.cache.get('products')
    }

    try {
      const data = await api.get('/products', params)
      if (Object.keys(params).length === 0) {
        this.cache.set('products', data)
      }
      return data
    } catch (error) {
      console.error('ProductService: Error fetching products', error)
      throw error
    }
  }

  /**
   * Fetch single product by ID
   */
  async getProductById(id) {
    try {
      const product = await api.get(`/products/${id}`)
      return product
    } catch (error) {
      console.error('ProductService: Error fetching product', error)
      throw error
    }
  }

  /**
   * Fetch products by category
   */
  async getProductsByCategory(categoryId) {
    return this.getAllProducts({ category: categoryId })
  }

  /**
   * Fetch products by brand
   */
  async getProductsByBrand(brandId) {
    return this.getAllProducts({ brand: brandId })
  }

  /**
   * Fetch featured products
   */
  async getFeaturedProducts(limit = 8) {
    return this.getAllProducts({ featured: true, perPage: limit })
  }

  /**
   * Fetch new products
   */
  async getNewProducts(limit = 8) {
    return this.getAllProducts({ new: true, perPage: limit })
  }

  /**
   * Fetch best seller products
   */
  async getBestSellerProducts(limit = 8) {
    return this.getAllProducts({ bestSeller: true, perPage: limit })
  }

  /**
   * Search products
   */
  async searchProducts(query) {
    return this.getAllProducts({ search: query })
  }

  /**
   * Filter and sort products
   */
  async filterProducts(options = {}) {
    const params = {}

    if (options.categoryId) params.category = options.categoryId
    if (options.brandId) params.brand = options.brandId
    if (options.minPrice !== undefined) params.minPrice = options.minPrice
    if (options.maxPrice !== undefined) params.maxPrice = options.maxPrice
    if (options.minRating) params.minRating = options.minRating
    if (options.sortBy) params.sortBy = options.sortBy
    if (options.page) params.page = options.page
    if (options.perPage) params.perPage = options.perPage
    if (options.search) params.search = options.search

    return this.getAllProducts(params)
  }

  /**
   * Sort products (client-side fallback)
   */
  sortProducts(products, sortBy) {
    const sorted = [...products]

    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => {
          const priceA = a.price * (1 - a.discount / 100)
          const priceB = b.price * (1 - b.discount / 100)
          return priceA - priceB
        })
        break
      case 'price-desc':
        sorted.sort((a, b) => {
          const priceA = a.price * (1 - a.discount / 100)
          const priceB = b.price * (1 - b.discount / 100)
          return priceB - priceA
        })
        break
      case 'newest':
        sorted.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0))
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      case 'featured':
      default:
        sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return sorted
  }

  /**
   * Get related products
   */
  async getRelatedProducts(productId, limit = 4) {
    const product = await this.getProductById(productId)
    if (!product) return []

    const products = await this.getAllProducts({ category: product.category })
    return products.filter(p => p.id !== productId).slice(0, limit)
  }

  /**
   * Create a new product
   */
  async createProduct(productData) {
    try {
      const result = await api.post('/products', productData)
      this.clearCache()
      return result
    } catch (error) {
      console.error('ProductService: Error creating product', error)
      throw error
    }
  }

  /**
   * Update a product
   */
  async updateProduct(id, productData) {
    try {
      const result = await api.put(`/products/${id}`, productData)
      this.clearCache()
      return result
    } catch (error) {
      console.error('ProductService: Error updating product', error)
      throw error
    }
  }

  /**
   * Delete a product
   */
  async deleteProduct(id) {
    try {
      await api.delete(`/products/${id}`)
      this.clearCache()
    } catch (error) {
      console.error('ProductService: Error deleting product', error)
      throw error
    }
  }

  /**
   * Clear cache
   */
  clearCache() {
    this.cache.clear()
  }
}

// Export singleton instance
export default new ProductService()

/**
 * Category Service
 * Handles all category-related data operations
 * Connected to Express.js API with PostgreSQL backend
 */

import api from './api'

class CategoryService {
  constructor() {
    this.cache = null
  }

  /**
   * Fetch all categories
   */
  async getAllCategories() {
    if (this.cache) {
      return this.cache
    }

    try {
      const data = await api.get('/categories')
      this.cache = data
      return data
    } catch (error) {
      console.error('CategoryService: Error fetching categories', error)
      throw error
    }
  }

  /**
   * Fetch category by ID
   */
  async getCategoryById(id) {
    try {
      return await api.get(`/categories/${id}`)
    } catch (error) {
      // Fallback to cache if API fails
      if (this.cache) {
        return this.cache.find(c => c.id === id)
      }
      throw error
    }
  }

  /**
   * Fetch category by name
   */
  async getCategoryByName(name) {
    const categories = await this.getAllCategories()
    return categories.find(c => c.name.toLowerCase() === name.toLowerCase())
  }

  /**
   * Get category name by ID
   */
  async getCategoryName(id) {
    const category = await this.getCategoryById(id)
    return category?.name || 'Unknown'
  }

  /**
   * Get category icon by ID
   */
  async getCategoryIcon(id) {
    const category = await this.getCategoryById(id)
    return category?.icon || '📦'
  }

  /**
   * Clear cache
   */
  clearCache() {
    this.cache = null
  }
}

// Export singleton instance
export default new CategoryService()

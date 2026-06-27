/**
 * Category Service
 * Handles all category-related data operations
 */

class CategoryService {
  constructor() {
    this.baseUrl = '/data'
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
      const response = await fetch(`${this.baseUrl}/categories.json`)
      if (!response.ok) throw new Error('Failed to fetch categories')
      const data = await response.json()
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
    const categories = await this.getAllCategories()
    return categories.find(c => c.id === id)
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

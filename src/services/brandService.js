/**
 * Brand Service
 * Handles all brand-related data operations
 * Connected to Express.js API with PostgreSQL backend
 */

import api from './api'

class BrandService {
  constructor() {
    this.cache = null
  }

  /**
   * Fetch all brands
   */
  async getAllBrands() {
    if (this.cache) {
      return this.cache
    }

    try {
      const data = await api.get('/brands')
      this.cache = data
      return data
    } catch (error) {
      console.error('BrandService: Error fetching brands', error)
      throw error
    }
  }

  /**
   * Fetch brand by ID
   */
  async getBrandById(id) {
    try {
      return await api.get(`/brands/${id}`)
    } catch (error) {
      // Fallback to cache if API fails
      if (this.cache) {
        return this.cache.find(b => b.id === id)
      }
      throw error
    }
  }

  /**
   * Fetch brand by name
   */
  async getBrandByName(name) {
    const brands = await this.getAllBrands()
    return brands.find(b => b.name.toLowerCase() === name.toLowerCase())
  }

  /**
   * Get brand name by ID
   */
  async getBrandName(id) {
    const brand = await this.getBrandById(id)
    return brand?.name || 'Unknown'
  }

  /**
   * Get brand logo by ID
   */
  async getBrandLogo(id) {
    const brand = await this.getBrandById(id)
    return brand?.logo || '🏢'
  }

  /**
   * Clear cache
   */
  clearCache() {
    this.cache = null
  }
}

// Export singleton instance
export default new BrandService()

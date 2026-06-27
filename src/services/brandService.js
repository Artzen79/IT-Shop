/**
 * Brand Service
 * Handles all brand-related data operations
 */

class BrandService {
  constructor() {
    this.baseUrl = '/data'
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
      const response = await fetch(`${this.baseUrl}/brands.json`)
      if (!response.ok) throw new Error('Failed to fetch brands')
      const data = await response.json()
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
    const brands = await this.getAllBrands()
    return brands.find(b => b.id === id)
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

/**
 * Product Service
 * Handles all product-related data operations
 * Can be extended to connect to real API in the future
 */

class ProductService {
  constructor() {
    this.baseUrl = '/data'
    this.cache = new Map()
  }

  /**
   * Fetch all products
   */
  async getAllProducts() {
    if (this.cache.has('products')) {
      return this.cache.get('products')
    }

    try {
      const response = await fetch(`${this.baseUrl}/products.json`)
      if (!response.ok) throw new Error('Failed to fetch products')
      const data = await response.json()
      this.cache.set('products', data)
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
    const products = await this.getAllProducts()
    return products.find(p => p.id === id)
  }

  /**
   * Fetch products by category
   */
  async getProductsByCategory(categoryId) {
    const products = await this.getAllProducts()
    return products.filter(p => p.category === categoryId)
  }

  /**
   * Fetch products by brand
   */
  async getProductsByBrand(brandId) {
    const products = await this.getAllProducts()
    return products.filter(p => p.brand === brandId)
  }

  /**
   * Fetch featured products
   */
  async getFeaturedProducts(limit = 8) {
    const products = await this.getAllProducts()
    return products.filter(p => p.featured).slice(0, limit)
  }

  /**
   * Fetch new products
   */
  async getNewProducts(limit = 8) {
    const products = await this.getAllProducts()
    return products.filter(p => p.new).slice(0, limit)
  }

  /**
   * Fetch best seller products
   */
  async getBestSellerProducts(limit = 8) {
    const products = await this.getAllProducts()
    return products.filter(p => p.bestSeller).slice(0, limit)
  }

  /**
   * Search products
   */
  async searchProducts(query) {
    const products = await this.getAllProducts()
    const lowerQuery = query.toLowerCase()
    return products.filter(p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery)
    )
  }

  /**
   * Filter and sort products
   */
  async filterProducts(options = {}) {
    let products = await this.getAllProducts()

    // Filter by category
    if (options.categoryId) {
      products = products.filter(p => p.category === options.categoryId)
    }

    // Filter by brand
    if (options.brandId) {
      products = products.filter(p => p.brand === options.brandId)
    }

    // Filter by price range
    if (options.minPrice !== undefined && options.maxPrice !== undefined) {
      products = products.filter(p => {
        const price = p.price * (1 - p.discount / 100)
        return price >= options.minPrice && price <= options.maxPrice
      })
    }

    // Filter by rating
    if (options.minRating) {
      products = products.filter(p => p.rating >= options.minRating)
    }

    // Sort
    if (options.sortBy) {
      products = this.sortProducts(products, options.sortBy)
    }

    // Pagination
    if (options.page && options.perPage) {
      const start = (options.page - 1) * options.perPage
      products = products.slice(start, start + options.perPage)
    }

    return products
  }

  /**
   * Sort products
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

    const products = await this.getAllProducts()
    return products.filter(p =>
      p.id !== productId && p.category === product.category
    ).slice(0, limit)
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

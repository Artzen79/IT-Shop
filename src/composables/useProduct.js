import { ref, computed } from 'vue'
import { useProductStore } from '@/stores/productStore'
import productService from '@/services/productService'
import categoryService from '@/services/categoryService'
import brandService from '@/services/brandService'

export const useProduct = () => {
  const productStore = useProductStore()
  const loading = ref(false)
  const error = ref(null)

  // Initialize store on first use
  const initialize = async () => {
    if (productStore.products.length === 0) {
      loading.value = true
      try {
        await productStore.initializeStore()
      } catch (err) {
        error.value = err.message
        console.error('Error initializing product store:', err)
      } finally {
        loading.value = false
      }
    }
  }

  // Get product by ID with full details
  const getProduct = async (id) => {
    const product = productStore.getProductById(id)
    if (!product) {
      error.value = 'Product not found'
      return null
    }
    return product
  }

  // Get products by category
  const getProductsByCategory = (categoryId) => {
    return productStore.products.filter(p => p.category === categoryId)
  }

  // Get products by brand
  const getProductsByBrand = (brandId) => {
    return productStore.products.filter(p => p.brand === brandId)
  }

  // Search products
  const searchProducts = (query) => {
    productStore.searchQuery = query
    return productStore.filteredProducts
  }

  // Set category filter
  const filterByCategory = (categoryId) => {
    productStore.selectedCategory = categoryId
    return productStore.filteredProducts
  }

  // Set brand filter
  const filterByBrand = (brandId) => {
    productStore.selectedBrand = brandId
    return productStore.filteredProducts
  }

  // Sort products
  const sortProducts = (sortType) => {
    productStore.sortBy = sortType
    return productStore.filteredProducts
  }

  // Filter by price range
  const filterByPrice = (min, max) => {
    productStore.priceRange = { min, max }
    return productStore.filteredProducts
  }

  // Get price with discount
  const getProductPrice = (product) => {
    const discountAmount = (product.price * product.discount) / 100
    return Math.round((product.price - discountAmount) * 100) / 100
  }

  // Get discount savings
  const getDiscountSavings = (product) => {
    const discount = (product.price * product.discount) / 100
    return Math.round(discount * 100) / 100
  }

  // Get all featured products
  const getFeaturedProducts = () => productStore.featuredProducts

  // Get all new products
  const getNewProducts = () => productStore.newProducts

  // Get all best seller products
  const getBestSellerProducts = () => productStore.bestSellerProducts

  // Get related products
  const getRelatedProducts = async (productId) => {
    try {
      const related = await productService.getRelatedProducts(productId, 4)
      return related
    } catch (err) {
      console.error('Error fetching related products:', err)
      return []
    }
  }

  // Get category name
  const getCategoryName = (categoryId) =>
    productStore.getCategoryName(categoryId)

  // Get brand name
  const getBrandName = (brandId) =>
    productStore.getBrandName(brandId)

  // Get active promotions
  const getActivePromotions = () =>
    productStore.getActivePromotions()

  // Reset all filters
  const resetFilters = () => {
    productStore.resetFilters()
  }

  return {
    // State
    loading,
    error,

    // Methods
    initialize,
    getProduct,
    getProductsByCategory,
    getProductsByBrand,
    searchProducts,
    filterByCategory,
    filterByBrand,
    sortProducts,
    filterByPrice,
    getProductPrice,
    getDiscountSavings,
    getFeaturedProducts,
    getNewProducts,
    getBestSellerProducts,
    getRelatedProducts,
    getCategoryName,
    getBrandName,
    getActivePromotions,
    resetFilters,

    // Store access
    store: productStore,
  }
}

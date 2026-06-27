import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProductStore = defineStore('product', () => {
  // State
  const products = ref([])
  const categories = ref([])
  const brands = ref([])
  const banners = ref([])
  const promotions = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Filters
  const selectedCategory = ref(null)
  const selectedBrand = ref(null)
  const searchQuery = ref('')
  const sortBy = ref('featured') // featured, price-asc, price-desc, newest, rating
  const priceRange = ref({ min: 0, max: 5000 })

  // Current Product
  const currentProduct = ref(null)

  // Computed
  const filteredProducts = computed(() => {
    let result = [...products.value]

    // Search filter
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      )
    }

    // Category filter
    if (selectedCategory.value) {
      result = result.filter(p => p.category === selectedCategory.value)
    }

    // Brand filter
    if (selectedBrand.value) {
      result = result.filter(p => p.brand === selectedBrand.value)
    }

    // Price range filter
    result = result.filter(p => {
      const price = p.price * (1 - p.discount / 100)
      return price >= priceRange.value.min && price <= priceRange.value.max
    })

    // Sorting
    switch (sortBy.value) {
      case 'price-asc':
        result.sort((a, b) => {
          const priceA = a.price * (1 - a.discount / 100)
          const priceB = b.price * (1 - b.discount / 100)
          return priceA - priceB
        })
        break
      case 'price-desc':
        result.sort((a, b) => {
          const priceA = a.price * (1 - a.discount / 100)
          const priceB = b.price * (1 - b.discount / 100)
          return priceB - priceA
        })
        break
      case 'newest':
        result.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0))
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  })

  const featuredProducts = computed(() =>
    products.value.filter(p => p.featured).slice(0, 8)
  )

  const newProducts = computed(() =>
    products.value.filter(p => p.new).slice(0, 8)
  )

  const bestSellerProducts = computed(() =>
    products.value.filter(p => p.bestSeller).slice(0, 8)
  )

  // Methods
  const fetchProducts = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await fetch('/data/products.json')
      if (!response.ok) throw new Error('Failed to fetch products')
      products.value = await response.json()
    } catch (err) {
      error.value = err.message
      console.error('Error fetching products:', err)
    } finally {
      loading.value = false
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch('/data/categories.json')
      if (!response.ok) throw new Error('Failed to fetch categories')
      categories.value = await response.json()
    } catch (err) {
      console.error('Error fetching categories:', err)
    }
  }

  const fetchBrands = async () => {
    try {
      const response = await fetch('/data/brands.json')
      if (!response.ok) throw new Error('Failed to fetch brands')
      brands.value = await response.json()
    } catch (err) {
      console.error('Error fetching brands:', err)
    }
  }

  const fetchBanners = async () => {
    try {
      const response = await fetch('/data/banners.json')
      if (!response.ok) throw new Error('Failed to fetch banners')
      banners.value = await response.json()
    } catch (err) {
      console.error('Error fetching banners:', err)
    }
  }

  const fetchPromotions = async () => {
    try {
      const response = await fetch('/data/promotions.json')
      if (!response.ok) throw new Error('Failed to fetch promotions')
      promotions.value = await response.json()
    } catch (err) {
      console.error('Error fetching promotions:', err)
    }
  }

  const initializeStore = async () => {
    await Promise.all([
      fetchProducts(),
      fetchCategories(),
      fetchBrands(),
      fetchBanners(),
      fetchPromotions(),
    ])
  }

  const getProductById = (id) => products.value.find(p => p.id === id)

  const getCategoryName = (categoryId) =>
    categories.value.find(c => c.id === categoryId)?.name || 'Unknown'

  const getBrandName = (brandId) =>
    brands.value.find(b => b.id === brandId)?.name || 'Unknown'

  const getActivePromotions = () =>
    promotions.value.filter(p => p.active)

  const getProductDiscount = (productId) => {
    const product = getProductById(productId)
    const activePromo = promotions.value.find(
      p => p.active && p.productIds.includes(productId)
    )
    return product?.discount || activePromo?.discount || 0
  }

  const getProductPrice = (productId) => {
    const product = getProductById(productId)
    const discount = getProductDiscount(productId)
    return product ? product.price * (1 - discount / 100) : 0
  }

  const resetFilters = () => {
    selectedCategory.value = null
    selectedBrand.value = null
    searchQuery.value = ''
    sortBy.value = 'featured'
    priceRange.value = { min: 0, max: 5000 }
  }

  return {
    // State
    products,
    categories,
    brands,
    banners,
    promotions,
    loading,
    error,
    selectedCategory,
    selectedBrand,
    searchQuery,
    sortBy,
    priceRange,
    currentProduct,

    // Computed
    filteredProducts,
    featuredProducts,
    newProducts,
    bestSellerProducts,

    // Methods
    initializeStore,
    fetchProducts,
    fetchCategories,
    fetchBrands,
    fetchBanners,
    fetchPromotions,
    getProductById,
    getCategoryName,
    getBrandName,
    getActivePromotions,
    getProductDiscount,
    getProductPrice,
    resetFilters,
  }
})

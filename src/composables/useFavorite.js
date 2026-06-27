import { computed } from 'vue'
import { useFavoriteStore } from '@/stores/favoriteStore'

export const useFavorite = () => {
  const favoriteStore = useFavoriteStore()

  // Initialize favorites from localStorage
  const initialize = () => {
    favoriteStore.initializeFavorites()
  }

  // Add product to favorites
  const addToFavorites = (product) => {
    initialize()
    return favoriteStore.addToFavorites(product)
  }

  // Remove product from favorites
  const removeFromFavorites = (productId) => {
    return favoriteStore.removeFromFavorites(productId)
  }

  // Toggle favorite status
  const toggleFavorite = (product) => {
    initialize()
    return favoriteStore.toggleFavorite(product)
  }

  // Check if product is favorite
  const isFavorite = (productId) => {
    return favoriteStore.isFavorite(productId)
  }

  // Get favorite by ID
  const getFavorite = (productId) => {
    return favoriteStore.getFavoriteById(productId)
  }

  // Get all favorites
  const getFavorites = () => {
    initialize()
    return favoriteStore.favorites
  }

  // Get favorites by category
  const getFavoritesByCategory = (categoryId) => {
    return favoriteStore.getFavoritesByCategory(categoryId)
  }

  // Get favorites by brand
  const getFavoritesByBrand = (brandId) => {
    return favoriteStore.getFavoritesByBrand(brandId)
  }

  // Get sorted favorites
  const getSortedFavorites = (sortBy = 'recent') => {
    return favoriteStore.getSortedFavorites(sortBy)
  }

  // Clear all favorites
  const clearFavorites = () => {
    favoriteStore.clearFavorites()
  }

  return {
    // Store access
    store: favoriteStore,

    // Computed
    favorites: computed(() => favoriteStore.favorites),
    favoriteCount: computed(() => favoriteStore.favoriteCount),
    favoriteIds: computed(() => favoriteStore.favoriteIds),

    // Methods
    initialize,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    getFavorite,
    getFavorites,
    getFavoritesByCategory,
    getFavoritesByBrand,
    getSortedFavorites,
    clearFavorites,
  }
}

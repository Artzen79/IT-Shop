import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const STORAGE_KEY = 'itshop_favorites'

export const useFavoriteStore = defineStore('favorite', () => {
  // State
  const favorites = ref([])

  // Initialize from localStorage
  const initializeFavorites = () => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        favorites.value = JSON.parse(stored)
      } catch (e) {
        console.error('Error loading favorites from localStorage:', e)
      }
    }
  }

  // Save to localStorage
  const saveToLocalStorage = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.value))
  }

  // Computed
  const favoriteCount = computed(() => favorites.value.length)

  const favoriteIds = computed(() => favorites.value.map(f => f.id))

  // Methods
  const addToFavorites = (product) => {
    const exists = favorites.value.find(f => f.id === product.id)
    if (!exists) {
      favorites.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        discount: product.discount,
        rating: product.rating,
        image: product.images[0],
        category: product.category,
        brand: product.brand,
        addedAt: new Date().toISOString(),
      })
      saveToLocalStorage()
      return true
    }
    return false
  }

  const removeFromFavorites = (productId) => {
    const index = favorites.value.findIndex(f => f.id === productId)
    if (index > -1) {
      favorites.value.splice(index, 1)
      saveToLocalStorage()
      return true
    }
    return false
  }

  const toggleFavorite = (product) => {
    if (isFavorite(product.id)) {
      return removeFromFavorites(product.id)
    } else {
      return addToFavorites(product)
    }
  }

  const isFavorite = (productId) =>
    favorites.value.some(f => f.id === productId)

  const clearFavorites = () => {
    favorites.value = []
    localStorage.removeItem(STORAGE_KEY)
  }

  const getFavoriteById = (productId) =>
    favorites.value.find(f => f.id === productId)

  const getFavoritesByCategory = (categoryId) =>
    favorites.value.filter(f => f.category === categoryId)

  const getFavoritesByBrand = (brandId) =>
    favorites.value.filter(f => f.brand === brandId)

  const getSortedFavorites = (sortBy = 'recent') => {
    let sorted = [...favorites.value]

    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => {
          const priceA = a.price * (1 - (a.discount || 0) / 100)
          const priceB = b.price * (1 - (b.discount || 0) / 100)
          return priceA - priceB
        })
        break
      case 'price-desc':
        sorted.sort((a, b) => {
          const priceA = a.price * (1 - (a.discount || 0) / 100)
          const priceB = b.price * (1 - (b.discount || 0) / 100)
          return priceB - priceA
        })
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      case 'recent':
      default:
        sorted.sort((a, b) =>
          new Date(b.addedAt) - new Date(a.addedAt)
        )
    }

    return sorted
  }

  return {
    // State
    favorites,

    // Computed
    favoriteCount,
    favoriteIds,

    // Methods
    initializeFavorites,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
    getFavoriteById,
    getFavoritesByCategory,
    getFavoritesByBrand,
    getSortedFavorites,
  }
})

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const STORAGE_KEY = 'itshop_cart'

export const useCartStore = defineStore('cart', () => {
  // State
  const items = ref([])

  // Initialize from localStorage
  const initializeCart = () => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        items.value = JSON.parse(stored)
      } catch (e) {
        console.error('Error loading cart from localStorage:', e)
      }
    }
  }

  // Save to localStorage
  const saveToLocalStorage = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  // Computed
  const itemCount = computed(() =>
    items.value.reduce((total, item) => total + item.quantity, 0)
  )

  const totalPrice = computed(() =>
    items.value.reduce((total, item) => total + item.price * item.quantity, 0)
  )

  const subtotal = computed(() => totalPrice.value)

  const tax = computed(() => {
    const TAX_RATE = 0.07 // 7% tax
    return Math.round(subtotal.value * TAX_RATE * 100) / 100
  })

  const shipping = computed(() => {
    if (subtotal.value === 0) return 0
    if (subtotal.value > 100) return 0 // Free shipping for orders over $100
    return 10
  })

  const total = computed(() =>
    Math.round((subtotal.value + tax.value + shipping.value) * 100) / 100
  )

  // Methods
  const addToCart = (product, quantity = 1) => {
    const existingItem = items.value.find(item => item.id === product.id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price * (1 - (product.discount || 0) / 100),
        image: product.images[0],
        quantity,
        discount: product.discount,
        originalPrice: product.price,
      })
    }

    saveToLocalStorage()
  }

  const removeFromCart = (productId) => {
    const index = items.value.findIndex(item => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
      saveToLocalStorage()
    }
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    const item = items.value.find(i => i.id === productId)
    if (item) {
      item.quantity = quantity
      saveToLocalStorage()
    }
  }

  const clearCart = () => {
    items.value = []
    localStorage.removeItem(STORAGE_KEY)
  }

  const isEmpty = () => items.value.length === 0

  const getCartSummary = () => ({
    itemCount: itemCount.value,
    subtotal: subtotal.value,
    tax: tax.value,
    shipping: shipping.value,
    total: total.value,
  })

  return {
    // State
    items,

    // Computed
    itemCount,
    totalPrice,
    subtotal,
    tax,
    shipping,
    total,

    // Methods
    initializeCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isEmpty,
    getCartSummary,
  }
})

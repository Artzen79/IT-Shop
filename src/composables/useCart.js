import { ref, computed } from 'vue'
import { useCartStore } from '@/stores/cartStore'

export const useCart = () => {
  const cartStore = useCartStore()
  const isInitialized = ref(false)

  // Initialize cart from localStorage
  const initialize = () => {
    if (!isInitialized.value) {
      cartStore.initializeCart()
      isInitialized.value = true
    }
  }

  // Add product to cart
  const addToCart = (product, quantity = 1) => {
    initialize()
    cartStore.addToCart(product, quantity)
    return true
  }

  // Remove product from cart
  const removeFromCart = (productId) => {
    cartStore.removeFromCart(productId)
  }

  // Update quantity
  const updateQuantity = (productId, quantity) => {
    cartStore.updateQuantity(productId, quantity)
  }

  // Increase quantity
  const increaseQuantity = (productId) => {
    const item = cartStore.items.find(i => i.id === productId)
    if (item) {
      cartStore.updateQuantity(productId, item.quantity + 1)
    }
  }

  // Decrease quantity
  const decreaseQuantity = (productId) => {
    const item = cartStore.items.find(i => i.id === productId)
    if (item && item.quantity > 1) {
      cartStore.updateQuantity(productId, item.quantity - 1)
    } else if (item) {
      removeFromCart(productId)
    }
  }

  // Clear cart
  const clearCart = () => {
    cartStore.clearCart()
  }

  // Check if product is in cart
  const isInCart = (productId) => {
    return cartStore.items.some(item => item.id === productId)
  }

  // Get cart item
  const getCartItem = (productId) => {
    return cartStore.items.find(item => item.id === productId)
  }

  // Get item count in cart
  const getItemCount = (productId) => {
    const item = cartStore.items.find(i => i.id === productId)
    return item ? item.quantity : 0
  }

  // Get cart summary
  const getCartSummary = () => {
    initialize()
    return cartStore.getCartSummary()
  }

  return {
    // Store access
    store: cartStore,

    // Computed
    items: computed(() => cartStore.items),
    itemCount: computed(() => cartStore.itemCount),
    totalPrice: computed(() => cartStore.totalPrice),
    subtotal: computed(() => cartStore.subtotal),
    tax: computed(() => cartStore.tax),
    shipping: computed(() => cartStore.shipping),
    total: computed(() => cartStore.total),

    // Methods
    initialize,
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    isInCart,
    getCartItem,
    getItemCount,
    getCartSummary,
  }
}

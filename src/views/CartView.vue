<template>
  <MainLayout>
    <div class="cart-page">
      <h1 class="page-title">Shopping Cart</h1>

      <div class="cart-wrapper">
        <!-- Cart Items Section -->
        <div class="cart-section">
          <CartList
            :items="cartItems"
            @remove-item="handleRemoveItem"
            @quantity-change="handleQuantityChange"
            @clear-cart="handleClearCart"
          />
        </div>

        <!-- Cart Summary Section -->
        <div class="summary-section">
          <CartSummary
            :subtotal="cartSummary.subtotal"
            :discount-total="cartSummary.discountTotal"
            :tax="cartSummary.tax"
            :shipping="cartSummary.shipping"
            :total="cartSummary.total"
            :is-empty="cartItems.length === 0"
            @checkout="handleCheckout"
            @promo-applied="handlePromoApplied"
          />
        </div>
      </div>

      <!-- Recommendations Section -->
      <section v-if="cartItems.length > 0" class="recommendations-section">
        <h2>You Might Also Like</h2>
        <ProductGrid :products="recommendedProducts" />
      </section>
    </div>
  </MainLayout>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import MainLayout from '@/layouts/MainLayout.vue'
import CartList from '@/components/cart/CartList.vue'
import CartSummary from '@/components/cart/CartSummary.vue'
import ProductGrid from '@/components/product/ProductGrid.vue'
import { useCart } from '@/composables/useCart'
import { useProduct } from '@/composables/useProduct'

const { initialize, getRelatedProducts } = useProduct()
const { items, itemCount, subtotal, tax, shipping, total } = useCart()

const cartItems = computed(() => items.value)

const cartSummary = computed(() => {
  // Calculate subtotal before discount
  const subtotalBeforeDiscount = items.value.reduce((sum, item) => {
    return sum + item.price * item.quantity
  }, 0)

  // Calculate total discount
  const discountTotal = items.value.reduce((sum, item) => {
    const discountAmount = item.price * (item.discount / 100)
    return sum + discountAmount * item.quantity
  }, 0)

  return {
    subtotal: (subtotalBeforeDiscount - discountTotal).toFixed(2),
    discountTotal: discountTotal.toFixed(2),
    tax: tax.value.toFixed(2),
    shipping: shipping.value.toFixed(2),
    total: total.value.toFixed(2)
  }
})

const recommendedProducts = computed(() => {
  if (items.value.length === 0) return []
  // Get products related to first item in cart
  return getRelatedProducts(items.value[0].id, 4)
})

const handleRemoveItem = (itemId) => {
  console.log('Item removed:', itemId)
}

const handleQuantityChange = (data) => {
  console.log('Quantity changed:', data)
}

const handleClearCart = () => {
  console.log('Cart cleared')
}

const handleCheckout = async (data) => {
  console.log('Proceeding to checkout:', data)
  // Navigate to checkout page (in future)
}

const handlePromoApplied = (data) => {
  console.log('Promo applied:', data)
}

onMounted(async () => {
  try {
    await initialize()
  } catch (error) {
    console.error('Failed to initialize:', error)
  }
})
</script>

<style scoped>
.cart-page {
  padding: var(--spacing-2xl) 0;
  min-height: calc(100vh - 200px);
}

.page-title {
  margin: 0 0 var(--spacing-3xl) 0;
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
  text-align: center;
}

/* Cart Wrapper */
.cart-wrapper {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: var(--spacing-2xl);
  margin-bottom: var(--spacing-3xl);
}

.cart-section {
  animation: slideInLeft 0.5s ease-out;
}

.summary-section {
  animation: slideInRight 0.5s ease-out;
}

/* Recommendations Section */
.recommendations-section {
  margin-top: var(--spacing-3xl);
  padding-top: var(--spacing-3xl);
  border-top: 2px solid var(--neutral-700);
  animation: slideInUp 0.5s ease-out;
}

.recommendations-section h2 {
  margin: 0 0 var(--spacing-xl) 0;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

/* Animations */
@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .cart-wrapper {
    grid-template-columns: 1fr;
  }

  .summary-section {
    display: none;
  }
}

@media (max-width: 768px) {
  .cart-page {
    padding: var(--spacing-lg) 0;
  }

  .page-title {
    font-size: var(--text-2xl);
    margin-bottom: var(--spacing-xl);
  }

  .cart-wrapper {
    gap: var(--spacing-lg);
    margin-bottom: var(--spacing-xl);
  }
}
</style>

<template>
  <div class="cart-summary">
    <!-- Header -->
    <h2 class="summary-title">Order Summary</h2>

    <!-- Summary Details -->
    <div class="summary-details">
      <div class="summary-row">
        <span class="row-label">Subtotal</span>
        <span class="row-value">${{ subtotal }}</span>
      </div>

      <div class="summary-row">
        <span class="row-label">Discount</span>
        <span class="row-value discount">${{ discountTotal }}</span>
      </div>

      <div class="summary-row">
        <span class="row-label">Tax (7%)</span>
        <span class="row-value">${{ tax }}</span>
      </div>

      <div class="summary-row">
        <span class="row-label">
          Shipping
          <span class="shipping-note">{{ shippingNote }}</span>
        </span>
        <span class="row-value">{{ shipping === 0 ? 'FREE' : `$${shipping}` }}</span>
      </div>

      <div class="summary-divider" />

      <div class="summary-row total">
        <span class="row-label">Total</span>
        <span class="row-value total-price">${{ total }}</span>
      </div>
    </div>

    <!-- Promo Code -->
    <div class="promo-section">
      <input
        v-model="promoCode"
        type="text"
        placeholder="Enter promo code"
        class="promo-input"
      />
      <button 
        class="promo-btn"
        @click="applyPromo"
        :disabled="!promoCode || loading"
      >
        {{ loading ? '⟳' : 'Apply' }}
      </button>
    </div>

    <!-- Promo Message -->
    <transition name="message-fade">
      <div v-if="promoMessage" class="promo-message" :class="promoStatus">
        {{ promoMessage }}
      </div>
    </transition>

    <!-- Checkout Button -->
    <button 
      class="checkout-btn"
      @click="handleCheckout"
      :disabled="isEmpty || loading"
    >
      <span v-if="!loading">🔒 Proceed to Checkout</span>
      <span v-else>Processing...</span>
    </button>

    <!-- Continue Shopping -->
    <router-link to="/products" class="continue-link">
      Continue Shopping
    </router-link>

    <!-- Trust Badges -->
    <div class="trust-badges">
      <div class="badge">
        <span>✓</span>
        <p>Secure Checkout</p>
      </div>
      <div class="badge">
        <span>✓</span>
        <p>Money Back Guarantee</p>
      </div>
      <div class="badge">
        <span>✓</span>
        <p>Fast Delivery</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  subtotal: {
    type: [Number, String],
    required: true
  },
  discountTotal: {
    type: [Number, String],
    default: 0
  },
  tax: {
    type: [Number, String],
    required: true
  },
  shipping: {
    type: [Number, String],
    required: true
  },
  total: {
    type: [Number, String],
    required: true
  },
  isEmpty: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['checkout', 'promo-applied'])

const promoCode = ref('')
const loading = ref(false)
const promoMessage = ref('')
const promoStatus = ref('')

const shippingNote = computed(() => {
  const subtotalNum = parseFloat(props.subtotal)
  if (subtotalNum > 100) {
    return 'Free on orders over $100'
  }
  return `$10 for orders under $100`
})

const applyPromo = async () => {
  if (!promoCode.value) return

  loading.value = true
  promoMessage.value = ''

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Mock promo codes
    const validPromos = {
      'SAVE10': 0.1,
      'SAVE20': 0.2,
      'WELCOME': 0.15
    }

    const discount = validPromos[promoCode.value.toUpperCase()]

    if (discount) {
      promoMessage.value = `Promo code applied! Save ${Math.round(discount * 100)}%`
      promoStatus.value = 'success'
      emit('promo-applied', {
        code: promoCode.value,
        discount
      })
      promoCode.value = ''
    } else {
      promoMessage.value = 'Invalid promo code'
      promoStatus.value = 'error'
    }

    setTimeout(() => {
      promoMessage.value = ''
    }, 3000)
  } catch (error) {
    promoMessage.value = 'Error applying promo code'
    promoStatus.value = 'error'
  } finally {
    loading.value = false
  }
}

const handleCheckout = async () => {
  loading.value = true
  try {
    // Simulate checkout process
    await new Promise(resolve => setTimeout(resolve, 1000))
    emit('checkout', {
      subtotal: props.subtotal,
      tax: props.tax,
      shipping: props.shipping,
      total: props.total
    })
  } catch (error) {
    console.error('Checkout error:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.cart-summary {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  padding: var(--spacing-xl);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
  border: 2px solid var(--neutral-700);
  border-radius: var(--radius-xl);
  position: sticky;
  top: var(--spacing-xl);
}

/* Title */
.summary-title {
  margin: 0;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
  padding-bottom: var(--spacing-lg);
  border-bottom: 2px solid var(--neutral-700);
}

/* Summary Details */
.summary-details {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) 0;
  font-size: var(--text-base);
}

.row-label {
  color: var(--neutral-300);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.shipping-note {
  font-size: var(--text-xs);
  color: var(--neutral-500);
  font-weight: normal;
}

.row-value {
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.row-value.discount {
  color: var(--success);
}

.summary-divider {
  height: 1px;
  background: var(--neutral-700);
  margin: var(--spacing-sm) 0;
}

.summary-row.total {
  padding: var(--spacing-lg) 0;
  border-top: 2px solid var(--neutral-700);
  border-bottom: 2px solid var(--neutral-700);
  font-size: var(--text-lg);
}

.total-price {
  color: var(--primary-blue);
  font-size: var(--text-2xl);
}

/* Promo Section */
.promo-section {
  display: flex;
  gap: var(--spacing-sm);
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border-radius: var(--radius-lg);
  border: 1px solid var(--neutral-700);
}

.promo-input {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--neutral-900);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-md);
  color: var(--neutral-100);
  font-size: var(--text-sm);
  transition: all var(--transition-fast);
}

.promo-input:focus {
  outline: none;
  border-color: var(--primary-blue);
  background: rgba(59, 130, 246, 0.05);
}

.promo-input::placeholder {
  color: var(--neutral-600);
}

.promo-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  background: var(--primary-blue);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-size: var(--text-sm);
  white-space: nowrap;
}

.promo-btn:hover:not(:disabled) {
  background: var(--primary-blue-light);
}

.promo-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Promo Message */
.promo-message {
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  text-align: center;
}

.promo-message.success {
  background: rgba(34, 197, 94, 0.2);
  color: #22c55e;
  border: 1px solid rgba(34, 197, 94, 0.3);
}

.promo-message.error {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

/* Checkout Button */
.checkout-btn {
  width: 100%;
  padding: var(--spacing-lg);
  background: var(--primary-blue);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  min-height: 44px;
}

.checkout-btn:hover:not(:disabled) {
  background: var(--primary-blue-light);
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
}

.checkout-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Continue Shopping */
.continue-link {
  text-align: center;
  padding: var(--spacing-md);
  color: var(--primary-blue);
  text-decoration: none;
  font-weight: var(--font-bold);
  transition: all var(--transition-fast);
  border-radius: var(--radius-lg);
}

.continue-link:hover {
  background: rgba(59, 130, 246, 0.1);
  color: var(--primary-blue-light);
}

/* Trust Badges */
.trust-badges {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-md);
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--neutral-700);
}

.badge {
  text-align: center;
  padding: var(--spacing-md);
}

.badge span {
  display: block;
  font-size: var(--text-2xl);
  color: var(--success);
  margin-bottom: var(--spacing-xs);
}

.badge p {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--neutral-400);
}

/* Message Fade Animation */
.message-fade-enter-active,
.message-fade-leave-active {
  transition: all var(--transition-fast);
}

.message-fade-enter-from,
.message-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Responsive */
@media (max-width: 1024px) {
  .cart-summary {
    position: static;
  }
}

@media (max-width: 768px) {
  .cart-summary {
    padding: var(--spacing-lg);
  }

  .trust-badges {
    grid-template-columns: 1fr;
  }
}
</style>

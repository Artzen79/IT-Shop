<template>
  <div class="add-to-cart">
    <!-- Quantity Selector -->
    <div v-if="showQuantity" class="quantity-selector">
      <button 
        class="qty-btn"
        @click="decreaseQty"
        :disabled="quantity <= 1 || isOutOfStock"
      >
        −
      </button>
      <input 
        v-model.number="quantity"
        type="number"
        class="qty-input"
        :min="1"
        :max="product.stock"
        @change="validateQuantity"
      />
      <button 
        class="qty-btn"
        @click="increaseQty"
        :disabled="quantity >= product.stock || isOutOfStock"
      >
        +
      </button>
    </div>

    <!-- Add to Cart Button -->
    <button 
      class="add-to-cart-btn"
      :class="{ [variant]: true }"
      @click="handleAddToCart"
      :disabled="isOutOfStock || loading"
    >
      <span v-if="!loading" class="btn-content">
        <span class="icon">🛒</span>
        <span class="text">
          {{ isOutOfStock ? 'Out of Stock' : 'Add to Cart' }}
        </span>
      </span>
      <span v-else class="loading-spinner">⟳</span>
    </button>

    <!-- Status Message -->
    <transition name="message-fade">
      <div v-if="statusMessage" class="status-message" :class="statusType">
        {{ statusMessage }}
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCart } from '@/composables/useCart'

const props = defineProps({
  product: {
    type: Object,
    required: true
  },
  showQuantity: {
    type: Boolean,
    default: true
  },
  variant: {
    type: String,
    enum: ['primary', 'secondary', 'compact'],
    default: 'primary'
  }
})

const emit = defineEmits(['added', 'error'])

const { addToCart } = useCart()

const quantity = ref(1)
const loading = ref(false)
const statusMessage = ref('')
const statusType = ref('')

const isOutOfStock = computed(() => props.product.stock === 0)

const increaseQty = () => {
  if (quantity.value < props.product.stock) {
    quantity.value++
  }
}

const decreaseQty = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const validateQuantity = () => {
  if (quantity.value < 1) {
    quantity.value = 1
  } else if (quantity.value > props.product.stock) {
    quantity.value = props.product.stock
  }
}

const handleAddToCart = async () => {
  if (isOutOfStock.value) return

  loading.value = true
  statusMessage.value = ''

  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500))

    addToCart(props.product, quantity.value)

    // Show success message
    statusMessage.value = `${quantity.value}x ${props.product.name} added to cart ✓`
    statusType.value = 'success'

    // Reset form
    quantity.value = 1

    emit('added', {
      product: props.product,
      quantity: quantity.value
    })

    // Clear message after 3 seconds
    setTimeout(() => {
      statusMessage.value = ''
    }, 3000)
  } catch (error) {
    statusMessage.value = 'Failed to add to cart. Please try again.'
    statusType.value = 'error'
    emit('error', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.add-to-cart {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

/* Quantity Selector */
.quantity-selector {
  display: flex;
  align-items: center;
  gap: 0;
  background: var(--neutral-800);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.qty-btn {
  flex: 0 0 40px;
  height: 40px;
  background: transparent;
  border: none;
  color: var(--neutral-300);
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.qty-btn:hover:not(:disabled) {
  background: var(--neutral-700);
  color: var(--primary-blue);
}

.qty-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.qty-input {
  flex: 1;
  height: 40px;
  background: transparent;
  border: none;
  border-left: 1px solid var(--neutral-700);
  border-right: 1px solid var(--neutral-700);
  color: var(--neutral-100);
  text-align: center;
  font-size: var(--text-base);
  font-weight: var(--font-bold);
}

.qty-input::-webkit-outer-spin-button,
.qty-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.qty-input[type='number'] {
  -moz-appearance: textfield;
}

.qty-input:focus {
  outline: none;
}

/* Add to Cart Button */
.add-to-cart-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-xl);
  border: none;
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-size: var(--text-base);
  min-height: 44px;
}

/* Primary Variant */
.add-to-cart-btn.primary {
  background: var(--primary-blue);
  color: white;
}

.add-to-cart-btn.primary:hover:not(:disabled) {
  background: var(--primary-blue-light);
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
}

/* Secondary Variant */
.add-to-cart-btn.secondary {
  background: var(--neutral-800);
  color: var(--neutral-300);
  border: 2px solid var(--neutral-700);
}

.add-to-cart-btn.secondary:hover:not(:disabled) {
  border-color: var(--primary-blue);
  background: rgba(59, 130, 246, 0.1);
  color: var(--primary-blue);
}

/* Compact Variant */
.add-to-cart-btn.compact {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  background: var(--primary-blue);
  color: white;
  min-height: 36px;
}

.add-to-cart-btn.compact:hover:not(:disabled) {
  background: var(--primary-blue-light);
}

/* Disabled State */
.add-to-cart-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Button Content */
.btn-content {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.icon {
  font-size: 1.2em;
}

.text {
  white-space: nowrap;
}

/* Loading Spinner */
.loading-spinner {
  display: inline-block;
  font-size: 1.2em;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Status Message */
.status-message {
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  font-size: var(--text-sm);
  text-align: center;
  font-weight: var(--font-bold);
}

.status-message.success {
  background: rgba(34, 197, 94, 0.2);
  color: #22c55e;
  border: 1px solid rgba(34, 197, 94, 0.3);
}

.status-message.error {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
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
@media (max-width: 768px) {
  .add-to-cart-btn {
    min-height: 40px;
    padding: var(--spacing-sm) var(--spacing-md);
  }

  .btn-content {
    gap: var(--spacing-sm);
  }

  .text {
    display: none;
  }

  .quantity-selector {
    width: 100%;
  }
}
</style>

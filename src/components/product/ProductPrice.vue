<template>
  <div class="product-price">
    <!-- Price Display -->
    <div class="price-display">
      <div v-if="hasDiscount" class="price-group">
        <span class="label">Original Price</span>
        <span class="original-price">฿{{ originalPrice }}</span>
      </div>

      <div class="price-group current">
        <span class="label">Current Price</span>
        <span class="current-price">฿{{ currentPrice }}</span>
      </div>
    </div>

    <!-- Discount Info -->
    <div v-if="hasDiscount" class="discount-info">
      <div class="discount-badge">-{{ discountPercentage }}%</div>
      <div class="savings-info">
        <p class="label">You Save</p>
        <p class="savings-amount">฿{{ savingsAmount }}</p>
      </div>
    </div>

    <!-- Price Breakdown -->
    <div class="price-breakdown">
      <div class="breakdown-item">
        <span>Base Price</span>
        <span>฿{{ basePrice }}</span>
      </div>
      <div v-if="hasDiscount" class="breakdown-item discount-row">
        <span>Discount</span>
        <span>-฿{{ savingsAmount }}</span>
      </div>
      <div class="breakdown-item total">
        <span>Total</span>
        <span>฿{{ currentPrice }}</span>
      </div>
    </div>

    <!-- Price Guarantee -->
    <div class="price-guarantee">
      <p>
        <span class="icon">✓</span>
        Best Price Guarantee - Price match available
      </p>
      <p>
        <span class="icon">✓</span>
        Secure transaction with encrypted payment
      </p>
    </div>

    <!-- Offer Timer (if flash sale) -->
    <div v-if="isFlashSale" class="flash-sale-timer">
      <p class="flash-label">⚡ Flash Sale - Ends In:</p>
      <p class="timer">{{ timeRemaining }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  },
  isFlashSale: {
    type: Boolean,
    default: false
  }
})

const originalPrice = computed(() => {
  return Math.round(props.product.price).toLocaleString()
})

const discountPercentage = computed(() => {
  return props.product.discount || 0
})

const hasDiscount = computed(() => discountPercentage.value > 0)

const currentPrice = computed(() => {
  const discounted = props.product.price * (1 - discountPercentage.value / 100)
  return Math.round(discounted).toLocaleString()
})

const savingsAmount = computed(() => {
  const savings = props.product.price - Math.round(props.product.price * (1 - discountPercentage.value / 100))
  return Math.round(savings).toLocaleString()
})

const basePrice = computed(() => originalPrice.value)

const timeRemaining = computed(() => {
  // Mock timer - would be based on actual sale end time
  return '2h 45m 30s'
})
</script>

<style scoped>
.product-price {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  padding: var(--spacing-xl);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-xl);
}

/* Price Display */
.price-display {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-lg);
}

.price-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.price-group.current {
  grid-column: span 2;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%);
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
}

.label {
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  color: var(--neutral-400);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.original-price {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  color: var(--neutral-400);
  text-decoration: line-through;
}

.current-price {
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  color: var(--primary-blue);
}

/* Discount Info */
.discount-info {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--spacing-lg);
  align-items: center;
  padding: var(--spacing-lg);
  background: rgba(239, 68, 68, 0.1);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(239, 68, 68, 0.3);
}

.discount-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, var(--danger) 0%, rgba(239, 68, 68, 0.8) 100%);
  border-radius: var(--radius-lg);
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: white;
  box-shadow: 0 0 20px rgba(239, 68, 68, 0.3);
}

.savings-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.savings-info .label {
  color: var(--neutral-400);
}

.savings-amount {
  margin: 0;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--success);
}

/* Price Breakdown */
.price-breakdown {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border-radius: var(--radius-lg);
  border: 1px solid var(--neutral-700);
}

.breakdown-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-sm) 0;
  border-bottom: 1px solid var(--neutral-700);
  font-size: var(--text-sm);
  color: var(--neutral-300);
}

.breakdown-item:last-child {
  border-bottom: none;
}

.breakdown-item.discount-row {
  color: var(--success);
}

.breakdown-item.total {
  padding-top: var(--spacing-md);
  border-top: 2px solid var(--neutral-600);
  font-weight: var(--font-bold);
  color: var(--primary-blue);
  font-size: var(--text-base);
}

/* Price Guarantee */
.price-guarantee {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.price-guarantee p {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--neutral-300);
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.icon {
  color: var(--success);
  font-weight: var(--font-bold);
  font-size: var(--text-base);
}

/* Flash Sale Timer */
.flash-sale-timer {
  padding: var(--spacing-lg);
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(249, 115, 22, 0.2) 100%);
  border: 2px solid var(--danger);
  border-radius: var(--radius-lg);
  text-align: center;
  animation: pulse 2s ease-in-out infinite;
}

.flash-label {
  margin: 0 0 var(--spacing-sm) 0;
  font-size: var(--text-sm);
  color: var(--neutral-300);
}

.timer {
  margin: 0;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--danger);
  font-family: 'Monaco', 'Courier New', monospace;
}

/* Responsive */
@media (max-width: 768px) {
  .product-price {
    padding: var(--spacing-lg);
  }

  .price-display {
    grid-template-columns: 1fr;
  }

  .price-group.current {
    grid-column: span 1;
  }

  .discount-badge {
    width: 60px;
    height: 60px;
    font-size: var(--text-lg);
  }

  .current-price {
    font-size: var(--text-3xl);
  }
}
</style>

<template>
  <div class="cart-item">
    <!-- Product Image -->
    <router-link :to="`/products/${item.id}`" class="item-image">
      <img :src="item.image" :alt="item.name" />
    </router-link>

    <!-- Product Info -->
    <div class="item-info">
      <router-link :to="`/products/${item.id}`" class="item-link">
        <h4 class="item-name">{{ item.name }}</h4>
      </router-link>
      <p class="item-price">฿{{ item.price.toLocaleString() }}</p>
      <p v-if="item.discount > 0" class="item-discount">
        ประหยัด ฿{{ savings }} (ลด {{ item.discount }}%)
      </p>
    </div>

    <!-- Quantity Control -->
    <div class="item-quantity">
      <QuantitySelector
        :value="item.quantity"
        :max="maxQuantity"
        @change="handleQuantityChange"
      />
    </div>

    <!-- Item Total -->
    <div class="item-total">
      <p class="total-label">Total</p>
      <p class="total-price">฿{{ itemTotal }}</p>
    </div>

    <!-- Remove Button -->
    <button 
      class="remove-btn"
      @click="handleRemove"
      title="Remove from cart"
    >
      🗑️
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import QuantitySelector from './QuantitySelector.vue'
import { useCart } from '@/composables/useCart'

const props = defineProps({
  item: {
    type: Object,
    required: true,
    validator: (item) => {
      return item.id && item.name && item.price && item.quantity
    }
  },
  maxQuantity: {
    type: Number,
    default: 10
  }
})

const emit = defineEmits(['remove', 'quantity-change'])

const { removeFromCart, updateQuantity } = useCart()

const savings = computed(() => {
  const discountAmount = props.item.price * (props.item.discount / 100)
  return Math.round(discountAmount).toLocaleString()
})

const itemTotal = computed(() => {
  const currentPrice = props.item.price * (1 - (props.item.discount || 0) / 100)
  return Math.round(currentPrice * props.item.quantity).toLocaleString()
})

const handleQuantityChange = (newQuantity) => {
  updateQuantity(props.item.id, newQuantity)
  emit('quantity-change', { itemId: props.item.id, quantity: newQuantity })
}

const handleRemove = () => {
  removeFromCart(props.item.id)
  emit('remove', props.item.id)
}
</script>

<style scoped>
.cart-item {
  display: grid;
  grid-template-columns: 80px 1fr 120px 100px 40px;
  gap: var(--spacing-lg);
  align-items: center;
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.cart-item:hover {
  border-color: var(--primary-blue);
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.1);
}

/* Product Image */
.item-image {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--neutral-900);
  text-decoration: none;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-fast);
}

.item-image:hover img {
  transform: scale(1.1);
}

/* Product Info */
.item-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.item-link {
  text-decoration: none;
  color: inherit;
}

.item-name {
  margin: 0;
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
  transition: color var(--transition-fast);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-link:hover .item-name {
  color: var(--primary-blue);
}

.item-price {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--neutral-400);
}

.item-discount {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--success);
  font-weight: var(--font-bold);
}

/* Quantity Control */
.item-quantity {
  display: flex;
  justify-content: center;
}

/* Item Total */
.item-total {
  text-align: right;
}

.total-label {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--neutral-500);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.total-price {
  margin: 0;
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--primary-blue);
}

/* Remove Button */
.remove-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: transparent;
  border: 2px solid var(--neutral-700);
  color: var(--neutral-400);
  cursor: pointer;
  font-size: var(--text-lg);
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.remove-btn:hover {
  border-color: var(--danger);
  background: rgba(239, 68, 68, 0.1);
  color: var(--danger);
}

/* Responsive */
@media (max-width: 1024px) {
  .cart-item {
    grid-template-columns: 70px 1fr 80px 70px 36px;
    gap: var(--spacing-md);
    padding: var(--spacing-md);
  }

  .item-image {
    width: 70px;
    height: 70px;
  }

  .item-name {
    font-size: var(--text-sm);
  }

  .total-price {
    font-size: var(--text-base);
  }
}

@media (max-width: 768px) {
  .cart-item {
    grid-template-columns: 60px 1fr 32px;
    gap: var(--spacing-md);
    padding: var(--spacing-md);
  }

  .item-image {
    width: 60px;
    height: 60px;
  }

  .item-quantity,
  .item-total {
    display: none;
  }

  .remove-btn {
    width: 32px;
    height: 32px;
    font-size: var(--text-base);
  }
}
</style>

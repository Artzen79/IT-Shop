<template>
  <div class="cart-list">
    <!-- Header -->
    <div class="cart-list-header">
      <h2 class="header-title">Shopping Cart</h2>
      <p class="item-count">{{ items.length }} {{ items.length === 1 ? 'item' : 'items' }}</p>
    </div>

    <!-- Items List -->
    <div v-if="items.length > 0" class="items-container">
      <CartItem
        v-for="item in items"
        :key="item.id"
        :item="item"
        @remove="handleRemoveItem"
        @quantity-change="handleQuantityChange"
      />
    </div>

    <!-- Empty Cart -->
    <div v-else class="empty-cart">
      <p class="empty-icon">🛒</p>
      <h3>Your Cart is Empty</h3>
      <p class="empty-message">Add some products to get started!</p>
      <router-link to="/products" class="continue-shopping-btn">
        Continue Shopping →
      </router-link>
    </div>

    <!-- Cart Actions -->
    <div v-if="items.length > 0" class="cart-actions">
      <router-link to="/products" class="continue-shopping-link">
        ← Continue Shopping
      </router-link>
      <button class="clear-cart-btn" @click="handleClearCart">
        🗑️ Clear Cart
      </button>
    </div>

    <!-- Clear Confirmation Modal -->
    <Modal v-model="showClearConfirm" title="Clear Cart?" size="sm">
      <p>Are you sure you want to remove all items from your cart?</p>
      <template #footer>
        <button class="btn-cancel" @click="showClearConfirm = false">Cancel</button>
        <button class="btn-confirm" @click="confirmClearCart">Clear All</button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CartItem from './CartItem.vue'
import Modal from '@/components/ui/Modal.vue'
import { useCart } from '@/composables/useCart'

const { clearCart } = useCart()

const props = defineProps({
  items: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['remove-item', 'quantity-change', 'clear-cart'])

const showClearConfirm = ref(false)

const handleRemoveItem = (itemId) => {
  emit('remove-item', itemId)
}

const handleQuantityChange = (data) => {
  emit('quantity-change', data)
}

const handleClearCart = () => {
  showClearConfirm.value = true
}

const confirmClearCart = () => {
  clearCart()
  showClearConfirm.value = false
  emit('clear-cart')
}
</script>

<style scoped>
.cart-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xl);
}

/* Header */
.cart-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: var(--spacing-lg);
  border-bottom: 2px solid var(--neutral-700);
}

.header-title {
  margin: 0;
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.item-count {
  margin: 0;
  font-size: var(--text-lg);
  color: var(--neutral-400);
}

/* Items Container */
.items-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

/* Empty Cart */
.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-lg);
  padding: var(--spacing-3xl);
  text-align: center;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
  border: 2px dashed var(--neutral-700);
  border-radius: var(--radius-xl);
}

.empty-icon {
  margin: 0;
  font-size: 4rem;
}

.empty-cart h3 {
  margin: 0;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.empty-message {
  margin: 0;
  font-size: var(--text-base);
  color: var(--neutral-400);
}

.continue-shopping-btn {
  display: inline-block;
  padding: var(--spacing-md) var(--spacing-xl);
  background: var(--primary-blue);
  color: white;
  border-radius: var(--radius-lg);
  text-decoration: none;
  font-weight: var(--font-bold);
  transition: all var(--transition-fast);
}

.continue-shopping-btn:hover {
  background: var(--primary-blue-light);
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
}

/* Cart Actions */
.cart-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-lg);
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border-radius: var(--radius-lg);
  border: 1px solid var(--neutral-700);
}

.continue-shopping-link {
  color: var(--primary-blue);
  text-decoration: none;
  font-weight: var(--font-bold);
  transition: all var(--transition-fast);
}

.continue-shopping-link:hover {
  color: var(--primary-blue-light);
}

.clear-cart-btn {
  padding: var(--spacing-md) var(--spacing-lg);
  background: rgba(239, 68, 68, 0.2);
  color: var(--danger);
  border: 1px solid var(--danger);
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.clear-cart-btn:hover {
  background: rgba(239, 68, 68, 0.3);
  box-shadow: 0 0 15px rgba(239, 68, 68, 0.2);
}

/* Modal Buttons */
.btn-cancel,
.btn-confirm {
  padding: var(--spacing-sm) var(--spacing-lg);
  border: none;
  border-radius: var(--radius-md);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-size: var(--text-sm);
}

.btn-cancel {
  background: var(--neutral-700);
  color: var(--neutral-300);
}

.btn-cancel:hover {
  background: var(--neutral-600);
}

.btn-confirm {
  background: var(--danger);
  color: white;
}

.btn-confirm:hover {
  background: rgba(239, 68, 68, 0.9);
  box-shadow: 0 0 15px rgba(239, 68, 68, 0.3);
}

/* Responsive */
@media (max-width: 768px) {
  .cart-list-header {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-md);
  }

  .cart-actions {
    flex-direction: column;
  }

  .continue-shopping-link,
  .clear-cart-btn {
    width: 100%;
    text-align: center;
  }
}
</style>

<template>
  <div class="product-card" :class="{ featured }">
    <!-- Image Container -->
    <div class="image-container">
      <router-link :to="`/products/${product.id}`" class="image-link">
        <img 
          :src="product.images[0]" 
          :alt="product.name"
          class="product-image"
        />
      </router-link>

      <!-- Overlay Controls -->
      <div class="overlay">
        <button class="quick-view-btn" @click="handleQuickView">
          👁️ Quick View
        </button>
      </div>

      <!-- Badge Section -->
      <div class="badges">
        <span v-if="product.discount > 0" class="badge discount-badge">
          -{{ product.discount }}%
        </span>
        <span v-if="product.new" class="badge new-badge">NEW</span>
        <span v-if="product.bestSeller" class="badge best-seller-badge">
          BEST
        </span>
      </div>

      <!-- Stock Status -->
      <div 
        class="stock-status"
        :class="{
          'in-stock': isInStock,
          'low-stock': isLowStock,
          'out-of-stock': isOutOfStock
        }"
      >
        {{ stockLabel }}
      </div>

      <!-- Favorite Button -->
      <button 
        class="favorite-btn"
        :class="{ active: isFavorited }"
        @click="toggleFavorite"
        :title="isFavorited ? 'Remove from favorites' : 'Add to favorites'"
      >
        ❤️
      </button>
    </div>

    <!-- Product Info -->
    <div class="product-info">
      <!-- Brand -->
      <p class="brand-name">{{ getBrandName }}</p>

      <!-- Name -->
      <router-link :to="`/products/${product.id}`" class="product-name-link">
        <h3 class="product-name">{{ product.name }}</h3>
      </router-link>

      <!-- Rating -->
      <div class="rating-section">
        <div class="stars">
          <span 
            v-for="i in 5" 
            :key="i"
            class="star"
            :class="{ filled: i <= Math.round(product.rating) }"
          >
            ⭐
          </span>
        </div>
        <span class="rating-value">({{ product.rating }})</span>
      </div>

      <!-- Price -->
      <div class="price-section">
        <span v-if="product.discount > 0" class="original-price">
          ฿{{ product.price.toLocaleString() }}
        </span>
        <span class="current-price">
          ฿{{ discountedPrice }}
        </span>
        <span v-if="product.discount > 0" class="savings">
          ประหยัด ฿{{ savings }}
        </span>
      </div>

      <!-- Add to Cart Button -->
      <button 
        class="add-to-cart-btn"
        @click="handleAddToCart"
        :disabled="isOutOfStock"
      >
        🛒 หยิบใส่ตะกร้า
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProduct } from '@/composables/useProduct'
import { useCart } from '@/composables/useCart'
import { useFavorite } from '@/composables/useFavorite'
import { useProductStore } from '@/stores/productStore'
import { useFavoriteStore } from '@/stores/favoriteStore'

const props = defineProps({
  product: {
    type: Object,
    required: true
  },
  featured: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['quick-view'])

const productStore = useProductStore()
const favoriteStore = useFavoriteStore()
const { getProductPrice, getDiscountSavings } = useProduct()
const { addToCart } = useCart()

// Computed Properties
const discountedPrice = computed(() => {
  return Math.round(getProductPrice(props.product)).toLocaleString()
})

const savings = computed(() => {
  return Math.round(getDiscountSavings(props.product)).toLocaleString()
})

const getBrandName = computed(() => {
  return productStore.getBrandName(props.product.brand)
})

const isInStock = computed(() => props.product.stock > 5)
const isLowStock = computed(() => props.product.stock > 0 && props.product.stock <= 5)
const isOutOfStock = computed(() => props.product.stock === 0)

const stockLabel = computed(() => {
  if (isInStock.value) return 'In Stock'
  if (isLowStock.value) return `Low Stock (${props.product.stock})`
  return 'Out of Stock'
})

const isFavorited = computed(() => {
  return favoriteStore.isFavorite(props.product.id)
})

// Methods
const handleQuickView = () => {
  emit('quick-view', props.product)
}

const handleAddToCart = () => {
  if (!isOutOfStock.value) {
    addToCart(props.product, 1)
  }
}

const toggleFavorite = () => {
  favoriteStore.toggleFavorite(props.product)
}
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  background: var(--neutral-800);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-xl);
  overflow: hidden;
  transition: all var(--transition-base);
  cursor: pointer;
  height: 100%;
}

.product-card:hover {
  transform: translateY(-8px);
  border-color: var(--primary-blue);
  box-shadow: 0 20px 40px rgba(59, 130, 246, 0.2);
}

.product-card.featured {
  transform: scale(1.05);
  border: 2px solid var(--primary-blue);
  box-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
}

/* Image Container */
.image-container {
  position: relative;
  overflow: hidden;
  background: var(--neutral-900);
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-link {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.image-container:hover .product-image {
  transform: scale(1.1);
}

.image-container:hover .overlay {
  opacity: 1;
}

/* Overlay */
.overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.7);
  opacity: 0;
  transition: opacity var(--transition-base);
  backdrop-filter: blur(2px);
}

.quick-view-btn {
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--primary-blue);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-size: var(--text-base);
}

.quick-view-btn:hover {
  background: var(--primary-blue-light);
  transform: scale(1.05);
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
}

/* Badges */
.badges {
  position: absolute;
  top: var(--spacing-md);
  left: var(--spacing-md);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
}

.discount-badge {
  background: var(--danger);
  color: white;
}

.new-badge {
  background: var(--success);
  color: white;
  animation: pulse 2s ease-in-out infinite;
}

.best-seller-badge {
  background: var(--warning);
  color: white;
}

/* Stock Status */
.stock-status {
  position: absolute;
  bottom: var(--spacing-md);
  right: var(--spacing-md);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
}

.stock-status.in-stock {
  background: rgba(34, 197, 94, 0.2);
  color: #22c55e;
}

.stock-status.low-stock {
  background: rgba(249, 115, 22, 0.2);
  color: #f97316;
}

.stock-status.out-of-stock {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

/* Favorite Button */
.favorite-btn {
  position: absolute;
  top: var(--spacing-md);
  right: var(--spacing-md);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid var(--neutral-600);
  background: rgba(0, 0, 0, 0.6);
  cursor: pointer;
  font-size: 1.5rem;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
}

.favorite-btn:hover {
  border-color: var(--danger);
  background: rgba(239, 68, 68, 0.2);
  transform: scale(1.1);
}

.favorite-btn.active {
  border-color: var(--danger);
  background: rgba(239, 68, 68, 0.3);
  animation: pulse 0.3s ease-out;
}

/* Product Info */
.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: var(--spacing-lg);
  gap: var(--spacing-md);
}

.brand-name {
  margin: 0;
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  color: var(--accent-cyan);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.product-name-link {
  text-decoration: none;
  color: inherit;
}

.product-name {
  margin: 0;
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
  line-height: var(--line-height-tight);
  transition: color var(--transition-fast);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-name-link:hover .product-name {
  color: var(--primary-blue);
}

/* Rating Section */
.rating-section {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.stars {
  display: flex;
  gap: 2px;
}

.star {
  font-size: 0.75rem;
  opacity: 0.3;
  transition: opacity var(--transition-fast);
}

.star.filled {
  opacity: 1;
}

.rating-value {
  font-size: var(--text-xs);
  color: var(--neutral-400);
}

/* Price Section */
.price-section {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.original-price {
  font-size: var(--text-sm);
  color: var(--neutral-500);
  text-decoration: line-through;
}

.current-price {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--primary-blue);
}

.savings {
  font-size: var(--text-xs);
  color: var(--success);
  font-weight: var(--font-bold);
}

/* Add to Cart Button */
.add-to-cart-btn {
  width: 100%;
  padding: var(--spacing-md);
  background: var(--primary-blue);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-size: var(--text-base);
}

.add-to-cart-btn:hover:not(:disabled) {
  background: var(--primary-blue-light);
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
}

.add-to-cart-btn:disabled {
  background: var(--neutral-600);
  cursor: not-allowed;
  opacity: 0.5;
}

/* Responsive */
@media (max-width: 768px) {
  .product-card.featured {
    transform: scale(1);
  }

  .product-name {
    font-size: var(--text-sm);
  }

  .quick-view-btn {
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: var(--text-sm);
  }
}
</style>

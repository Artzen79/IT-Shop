<template>
  <div class="product-info">
    <!-- Brand & Title -->
    <div class="header-section">
      <p class="brand">{{ brandName }}</p>
      <h1 class="product-name">{{ product.name }}</h1>
    </div>

    <!-- Rating & Reviews -->
    <div class="rating-section">
      <div class="rating-display">
        <span v-for="i in 5" :key="i" class="star">⭐</span>
        <span class="rating-value">({{ product.rating }})</span>
      </div>
      <p class="review-count">{{ reviewCount }} Reviews</p>
    </div>

    <!-- Stock Status -->
    <div class="stock-section">
      <span 
        class="stock-badge"
        :class="{
          'in-stock': isInStock,
          'low-stock': isLowStock,
          'out-of-stock': isOutOfStock
        }"
      >
        {{ stockLabel }}
      </span>
      <span v-if="product.stock > 0" class="stock-count">
        {{ product.stock }} in stock
      </span>
    </div>

    <!-- Description -->
    <div class="description-section">
      <h3>Description</h3>
      <p>{{ product.description }}</p>
    </div>

    <!-- Specifications -->
    <div v-if="specifications.length > 0" class="specs-section">
      <h3>Specifications</h3>
      <div class="specs-grid">
        <div v-for="spec in specifications" :key="spec.key" class="spec-item">
          <span class="spec-label">{{ spec.key }}</span>
          <span class="spec-value">{{ spec.value }}</span>
        </div>
      </div>
    </div>

    <!-- Seller Info (Future) -->
    <div class="seller-section">
      <h3>Seller Information</h3>
      <div class="seller-card">
        <p class="seller-name">🏢 Official Store</p>
        <p class="seller-rating">⭐ 4.8/5 (1,234 reviews)</p>
        <p class="response-time">📞 Response time: < 2 hours</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProductStore } from '@/stores/productStore'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const productStore = useProductStore()

const brandName = computed(() => {
  return productStore.getBrandName(props.product.brand)
})

const isInStock = computed(() => props.product.stock > 5)
const isLowStock = computed(() => props.product.stock > 0 && props.product.stock <= 5)
const isOutOfStock = computed(() => props.product.stock === 0)

const stockLabel = computed(() => {
  if (isInStock.value) return '✓ In Stock'
  if (isLowStock.value) return '⚠️ Low Stock'
  return '✕ Out of Stock'
})

const reviewCount = computed(() => {
  return Math.floor(props.product.rating * 200)
})

const specifications = computed(() => {
  if (!props.product.specification) return []
  return Object.entries(props.product.specification).map(([key, value]) => ({
    key: key.charAt(0).toUpperCase() + key.slice(1),
    value
  }))
})
</script>

<style scoped>
.product-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

/* Header Section */
.header-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  border-bottom: 1px solid var(--neutral-700);
  padding-bottom: var(--spacing-lg);
}

.brand {
  margin: 0;
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  color: var(--accent-cyan);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.product-name {
  margin: 0;
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
  line-height: var(--line-height-tight);
}

/* Rating Section */
.rating-section {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  padding: var(--spacing-lg) 0;
  border-bottom: 1px solid var(--neutral-700);
}

.rating-display {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.star {
  font-size: var(--text-lg);
}

.rating-value {
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  color: var(--neutral-300);
  margin-left: var(--spacing-sm);
}

.review-count {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--neutral-400);
}

/* Stock Section */
.stock-section {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-lg) 0;
  border-bottom: 1px solid var(--neutral-700);
}

.stock-badge {
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
}

.stock-badge.in-stock {
  background: rgba(34, 197, 94, 0.2);
  color: #22c55e;
}

.stock-badge.low-stock {
  background: rgba(249, 115, 22, 0.2);
  color: #f97316;
}

.stock-badge.out-of-stock {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

.stock-count {
  font-size: var(--text-sm);
  color: var(--neutral-400);
}

/* Description Section */
.description-section {
  padding: var(--spacing-lg) 0;
  border-bottom: 1px solid var(--neutral-700);
}

.description-section h3 {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.description-section p {
  margin: 0;
  font-size: var(--text-base);
  color: var(--neutral-300);
  line-height: var(--line-height-normal);
}

/* Specs Section */
.specs-section {
  padding: var(--spacing-lg) 0;
  border-bottom: 1px solid var(--neutral-700);
}

.specs-section h3 {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.specs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-md);
}

.spec-item {
  display: flex;
  flex-direction: column;
  padding: var(--spacing-md);
  background: var(--neutral-800);
  border-radius: var(--radius-md);
  border: 1px solid var(--neutral-700);
}

.spec-label {
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  color: var(--accent-cyan);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: var(--spacing-sm);
}

.spec-value {
  font-size: var(--text-sm);
  color: var(--neutral-200);
}

/* Seller Section */
.seller-section {
  padding: var(--spacing-lg) 0;
}

.seller-section h3 {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.seller-card {
  padding: var(--spacing-lg);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
}

.seller-card p {
  margin: 0 0 var(--spacing-sm) 0;
  font-size: var(--text-sm);
  color: var(--neutral-300);
}

.seller-card p:last-child {
  margin: 0;
}

.seller-name {
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.seller-rating {
  color: var(--warning);
}

.response-time {
  color: var(--success);
}

/* Responsive */
@media (max-width: 768px) {
  .product-info {
    gap: var(--spacing-lg);
  }

  .product-name {
    font-size: var(--text-2xl);
  }

  .specs-grid {
    grid-template-columns: 1fr;
  }
}
</style>

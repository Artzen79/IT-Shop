<template>
  <section class="best-seller-section">
    <div class="section-header">
      <h2 class="section-title">🏆 Best Sellers</h2>
      <p class="section-subtitle">Most popular products chosen by customers</p>
    </div>

    <div class="best-seller-container">
      <div class="best-seller-grid">
        <router-link
          v-for="(product, index) in bestSellerProducts.slice(0, 4)"
          :key="product.id"
          :to="`/product/${product.id}`"
          class="best-seller-card"
          :class="{ 'featured': index === 0 }"
        >
          <div class="rank-badge">
            <span v-if="index === 0" class="rank-1">1st</span>
            <span v-else-if="index === 1" class="rank-2">2nd</span>
            <span v-else-if="index === 2" class="rank-3">3rd</span>
            <span v-else class="rank-other">{{ index + 1 }}</span>
          </div>

          <div class="product-image">
            <img :src="product.images[0]" :alt="product.name" />
          </div>

          <div class="product-details">
            <h3 class="product-name">{{ product.name }}</h3>

            <div class="rating-sales">
              <div class="rating">
                <span class="stars">⭐ {{ product.rating }}</span>
              </div>
              <div class="sold-count">
                {{ Math.floor(Math.random() * 1000) + 100 }} sold
              </div>
            </div>

            <div class="price-display">
              <span class="current-price">
                ฿{{ Math.round(product.price * (1 - product.discount / 100)).toLocaleString() }}
              </span>
              <span v-if="product.discount > 0" class="original-price">
                ฿{{ product.price.toLocaleString() }}
              </span>
            </div>

            <button class="add-to-cart-btn" @click.prevent="console.log('Add to cart')">
              หยิบใส่ตะกร้า
            </button>
          </div>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()

const bestSellerProducts = computed(() => {
  return productStore.products
    .filter(p => p.bestSeller)
    .sort((a, b) => b.rating - a.rating)
})
</script>

<style scoped>
.best-seller-section {
  margin-bottom: var(--spacing-3xl);
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.section-title {
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  margin: 0 0 var(--spacing-md) 0;
  background: linear-gradient(135deg, var(--accent-orange) 0%, var(--warning) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-subtitle {
  font-size: var(--text-lg);
  color: var(--neutral-400);
  margin: 0;
}

.best-seller-container {
  background: linear-gradient(135deg, rgba(249, 115, 22, 0.05) 0%, transparent 100%);
  padding: var(--spacing-2xl);
  border-radius: var(--radius-2xl);
  border: 1px solid var(--neutral-700);
}

.best-seller-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--spacing-xl);
}

.best-seller-card {
  display: flex;
  flex-direction: column;
  background: var(--primary-darker);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-xl);
  overflow: hidden;
  text-decoration: none;
  transition: all var(--transition-base);
  position: relative;
}

.best-seller-card.featured {
  grid-column: 1;
  border: 2px solid var(--accent-orange);
  box-shadow: 0 0 30px rgba(249, 115, 22, 0.2);
  transform: scale(1.05);
}

.best-seller-card:hover {
  transform: translateY(-6px);
  border-color: var(--accent-orange);
}

.best-seller-card.featured:hover {
  transform: scale(1.08) translateY(-8px);
  box-shadow: 0 10px 40px rgba(249, 115, 22, 0.4);
}

.rank-badge {
  position: absolute;
  top: var(--spacing-md);
  right: var(--spacing-md);
  z-index: 10;
  font-weight: var(--font-bold);
  font-size: var(--text-lg);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-lg);
  min-width: 50px;
  text-align: center;
}

.rank-1 {
  background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
  color: black;
}

.rank-2 {
  background: linear-gradient(135deg, #C0C0C0 0%, #808080 100%);
  color: white;
}

.rank-3 {
  background: linear-gradient(135deg, #CD7F32 0%, #8B4513 100%);
  color: white;
}

.rank-other {
  background: var(--neutral-600);
  color: white;
}

.product-image {
  width: 100%;
  height: 280px;
  overflow: hidden;
  background: var(--neutral-800);
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.best-seller-card:hover .product-image img {
  transform: scale(1.1);
}

.product-details {
  display: flex;
  flex-direction: column;
  padding: var(--spacing-lg);
  flex: 1;
  gap: var(--spacing-md);
}

.product-name {
  margin: 0;
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--neutral-50);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.rating-sales {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: var(--spacing-md);
  border-bottom: 1px solid var(--neutral-700);
}

.rating {
  display: flex;
  align-items: center;
}

.stars {
  color: var(--warning);
  font-weight: var(--font-semibold);
  font-size: var(--text-base);
}

.sold-count {
  font-size: var(--text-sm);
  color: var(--neutral-400);
}

.price-display {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-md);
}

.current-price {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--accent-orange);
}

.original-price {
  font-size: var(--text-sm);
  color: var(--neutral-400);
  text-decoration: line-through;
}

.add-to-cart-btn {
  padding: var(--spacing-md) var(--spacing-lg);
  background: linear-gradient(135deg, var(--accent-orange) 0%, var(--warning) 100%);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
  margin-top: auto;
}

.add-to-cart-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(249, 115, 22, 0.4);
}

/* Responsive */
@media (max-width: 1024px) {
  .best-seller-grid {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }

  .best-seller-card.featured {
    grid-column: auto;
    transform: scale(1);
  }

  .best-seller-card.featured:hover {
    transform: translateY(-6px);
  }
}

@media (max-width: 768px) {
  .section-title {
    font-size: var(--text-2xl);
  }

  .best-seller-container {
    padding: var(--spacing-lg);
  }

  .best-seller-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-md);
  }

  .product-image {
    height: 200px;
  }

  .current-price {
    font-size: var(--text-xl);
  }

  .add-to-cart-btn {
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: var(--text-sm);
  }
}
</style>

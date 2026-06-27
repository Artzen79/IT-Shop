<template>
  <section class="featured-section">
    <div class="section-header">
      <h2 class="section-title">Featured Products</h2>
      <p class="section-subtitle">Handpicked items we recommend for you</p>
    </div>

    <div class="products-grid">
      <router-link
        v-for="product in productStore.featuredProducts"
        :key="product.id"
        :to="`/product/${product.id}`"
        class="product-card"
      >
        <div class="product-image">
          <img :src="product.images[0]" :alt="product.name" />
          <div v-if="product.discount > 0" class="discount-badge">
            -{{ product.discount }}%
          </div>
          <div class="product-overlay">
            <button class="quick-view-btn" @click.prevent="console.log('Quick view')">
              👁️ Quick View
            </button>
          </div>
        </div>

        <div class="product-info">
          <h3 class="product-name">{{ product.name }}</h3>
          
          <div class="product-rating">
            <span class="stars">
              ⭐ {{ product.rating }}
            </span>
            <span class="reviews">({{ Math.floor(Math.random() * 200) }} reviews)</span>
          </div>

          <div class="product-price">
            <span v-if="product.discount > 0" class="original-price">
              ฿{{ product.price.toLocaleString() }}
            </span>
            <span class="current-price">
              ฿{{ Math.round(product.price * (1 - product.discount / 100)).toLocaleString() }}
            </span>
          </div>

          <div class="product-stock">
            <span v-if="product.stock > 5" class="in-stock">In Stock</span>
            <span v-else-if="product.stock > 0" class="low-stock">{{ product.stock }} left</span>
            <span v-else class="out-of-stock">Out of Stock</span>
          </div>
        </div>
      </router-link>
    </div>

    <div class="view-all">
      <router-link to="/products" class="view-all-btn">
        View All Products →
      </router-link>
    </div>
  </section>
</template>

<script setup>
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()
</script>

<style scoped>
.featured-section {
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
  background: linear-gradient(135deg, var(--primary-blue-light) 0%, var(--accent-cyan) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-subtitle {
  font-size: var(--text-lg);
  color: var(--neutral-400);
  margin: 0;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-2xl);
}

.product-card {
  display: flex;
  flex-direction: column;
  background: var(--primary-darker);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-xl);
  overflow: hidden;
  text-decoration: none;
  transition: all var(--transition-base);
  height: 100%;
}

.product-card:hover {
  transform: translateY(-8px);
  border-color: var(--primary-blue);
  box-shadow: 0 10px 40px rgba(59, 130, 246, 0.2);
}

.product-image {
  position: relative;
  width: 100%;
  height: 250px;
  overflow: hidden;
  background: var(--neutral-800);
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.discount-badge {
  position: absolute;
  top: var(--spacing-md);
  right: var(--spacing-md);
  background: var(--danger);
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  font-size: var(--text-sm);
  z-index: 5;
}

.product-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--transition-base);
  z-index: 10;
}

.product-card:hover .product-overlay {
  opacity: 1;
}

.quick-view-btn {
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--primary-blue);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  cursor: pointer;
  font-weight: var(--font-semibold);
  transition: all var(--transition-fast);
  font-size: var(--text-base);
}

.quick-view-btn:hover {
  background: var(--primary-blue-light);
  transform: scale(1.05);
}

.product-info {
  display: flex;
  flex-direction: column;
  padding: var(--spacing-lg);
  flex: 1;
}

.product-name {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--neutral-50);
  line-height: var(--line-height-tight);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
  font-size: var(--text-sm);
}

.stars {
  color: var(--warning);
  font-weight: var(--font-semibold);
}

.reviews {
  color: var(--neutral-500);
}

.product-price {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}

.original-price {
  font-size: var(--text-sm);
  color: var(--neutral-400);
  text-decoration: line-through;
}

.current-price {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  color: var(--primary-blue-light);
}

.product-stock {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  margin-top: auto;
}

.in-stock {
  color: var(--success);
}

.low-stock {
  color: var(--warning);
}

.out-of-stock {
  color: var(--danger);
}

.view-all {
  display: flex;
  justify-content: center;
}

.view-all-btn {
  display: inline-block;
  padding: var(--spacing-md) var(--spacing-2xl);
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--accent-cyan) 100%);
  color: white;
  text-decoration: none;
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  transition: all var(--transition-fast);
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
}

.view-all-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 30px rgba(59, 130, 246, 0.5);
}

/* Responsive */
@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: var(--spacing-lg);
  }
}

@media (max-width: 768px) {
  .section-title {
    font-size: var(--text-2xl);
  }

  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: var(--spacing-md);
  }

  .product-image {
    height: 180px;
  }

  .product-info {
    padding: var(--spacing-md);
  }

  .current-price {
    font-size: var(--text-lg);
  }
}
</style>

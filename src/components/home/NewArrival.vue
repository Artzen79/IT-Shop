<template>
  <section class="new-arrival-section">
    <div class="section-header">
      <h2 class="section-title">✨ New Arrivals</h2>
      <p class="section-subtitle">Fresh products just added to our store</p>
    </div>

    <div class="carousel-container">
      <button
        class="carousel-nav prev"
        @click="scrollCarousel(-1)"
        aria-label="Previous products"
      >
        ❮
      </button>

      <div class="carousel-track" ref="carouselTrack">
        <router-link
          v-for="product in productStore.newProducts"
          :key="product.id"
          :to="`/product/${product.id}`"
          class="carousel-item"
        >
          <div class="new-badge">NEW</div>
          <div class="product-image">
            <img :src="product.images[0]" :alt="product.name" />
          </div>

          <div class="product-card-body">
            <h3 class="product-name">{{ product.name }}</h3>
            <p class="product-brand">{{ getBrandName(product.brand) }}</p>

            <div class="product-price">
              <span class="current-price">
                ฿{{ Math.round(product.price * (1 - product.discount / 100)).toLocaleString() }}
              </span>
              <span v-if="product.discount > 0" class="discount">
                -{{ product.discount }}%
              </span>
            </div>

            <button class="view-details-btn" @click.prevent="handleViewDetails(product)">
              View Details
            </button>
          </div>
        </router-link>
      </div>

      <button
        class="carousel-nav next"
        @click="scrollCarousel(1)"
        aria-label="Next products"
      >
        ❯
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()
const carouselTrack = ref(null)

const scrollCarousel = (direction) => {
  if (carouselTrack.value) {
    const itemWidth = 280 + 16 // item width + gap
    carouselTrack.value.scrollBy({
      left: itemWidth * direction,
      behavior: 'smooth',
    })
  }
}

const getBrandName = (brandId) => {
  const brand = productStore.brands.find(b => b.id === brandId)
  return brand?.name || 'Unknown'
}

const handleViewDetails = (product) => {
  // This will be handled by router-link
  console.log('Viewing product:', product.name)
}
</script>

<style scoped>
.new-arrival-section {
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
  background: linear-gradient(135deg, var(--accent-purple) 0%, var(--primary-blue-light) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-subtitle {
  font-size: var(--text-lg);
  color: var(--neutral-400);
  margin: 0;
}

.carousel-container {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.carousel-track {
  display: flex;
  gap: var(--spacing-lg);
  overflow-x: auto;
  scroll-behavior: smooth;
  padding: var(--spacing-md) 0;
  scroll-padding: var(--spacing-md);

  /* Hide scrollbar */
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.carousel-track::-webkit-scrollbar {
  display: none;
}

.carousel-item {
  flex: 0 0 280px;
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

.carousel-item:hover {
  transform: translateY(-6px);
  border-color: var(--accent-purple);
  box-shadow: 0 10px 30px rgba(168, 85, 247, 0.2);
}

.new-badge {
  position: absolute;
  top: var(--spacing-md);
  left: var(--spacing-md);
  background: linear-gradient(135deg, var(--accent-purple) 0%, var(--primary-blue) 100%);
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  font-size: var(--text-xs);
  z-index: 10;
  animation: slideInDown 0.6s ease-out;
}

.product-image {
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: var(--neutral-800);
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.carousel-item:hover .product-image img {
  transform: scale(1.1);
}

.product-card-body {
  display: flex;
  flex-direction: column;
  padding: var(--spacing-lg);
  flex: 1;
  gap: var(--spacing-md);
}

.product-name {
  margin: 0;
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--neutral-50);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-brand {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--neutral-400);
}

.product-price {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  font-weight: var(--font-semibold);
}

.current-price {
  font-size: var(--text-lg);
  color: var(--primary-blue-light);
}

.discount {
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--danger);
  color: white;
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
}

.view-details-btn {
  padding: var(--spacing-md) var(--spacing-lg);
  background: transparent;
  border: 2px solid var(--accent-purple);
  color: var(--accent-purple);
  border-radius: var(--radius-lg);
  font-weight: var(--font-semibold);
  cursor: pointer;
  transition: all var(--transition-fast);
  margin-top: auto;
}

.view-details-btn:hover {
  background: var(--accent-purple);
  color: white;
  transform: translateY(-2px);
}

.carousel-nav {
  flex-shrink: 0;
  width: 50px;
  height: 50px;
  background: var(--primary-blue);
  border: none;
  color: white;
  font-size: var(--text-2xl);
  cursor: pointer;
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 5;
}

.carousel-nav:hover {
  background: var(--primary-blue-light);
  transform: scale(1.1);
}

.carousel-nav:active {
  transform: scale(0.95);
}

@keyframes slideInDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .carousel-item {
    flex: 0 0 220px;
  }

  .carousel-nav {
    width: 40px;
    height: 40px;
    font-size: var(--text-lg);
  }
}

@media (max-width: 768px) {
  .section-title {
    font-size: var(--text-2xl);
  }

  .carousel-container {
    gap: var(--spacing-md);
  }

  .carousel-item {
    flex: 0 0 180px;
  }

  .product-image {
    height: 150px;
  }

  .carousel-nav {
    width: 36px;
    height: 36px;
    font-size: var(--text-lg);
  }
}
</style>

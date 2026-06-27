<template>
  <div class="related-products">
    <div class="section-header">
      <h2 class="section-title">Related Products</h2>
      <p class="section-subtitle">You might also like</p>
    </div>

    <div class="carousel-container">
      <!-- Navigation Button - Previous -->
      <button 
        class="nav-btn prev-btn"
        @click="scrollLeft"
        :disabled="scrollPosition === 0"
      >
        ‹
      </button>

      <!-- Carousel -->
      <div ref="carousel" class="carousel">
        <ProductCard
          v-for="product in relatedProducts"
          :key="product.id"
          :product="product"
          class="carousel-item"
          @quick-view="handleQuickView"
        />
      </div>

      <!-- Navigation Button - Next -->
      <button 
        class="nav-btn next-btn"
        @click="scrollRight"
        :disabled="isAtEnd"
      >
        ›
      </button>
    </div>

    <!-- Dots Indicator -->
    <div class="carousel-dots">
      <button
        v-for="(_, index) in dotCount"
        :key="index"
        class="dot"
        :class="{ active: index === activeDot }"
        @click="goToSlide(index)"
      />
    </div>

    <!-- View All Button -->
    <div class="view-all">
      <router-link to="/products" class="view-all-btn">
        View All Products →
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import ProductCard from './ProductCard.vue'
import { useProduct } from '@/composables/useProduct'

const props = defineProps({
  productId: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['quick-view'])

const { getRelatedProducts } = useProduct()
const carousel = ref(null)
const scrollPosition = ref(0)
const itemWidth = 280 // Same as min width in ProductCard

const relatedProducts = computed(() => {
  return getRelatedProducts(props.productId, 8)
})

const dotCount = computed(() => {
  return Math.ceil(relatedProducts.value.length / 4)
})

const activeDot = computed(() => {
  return Math.floor(scrollPosition.value / itemWidth / 4)
})

const isAtEnd = computed(() => {
  if (!carousel.value) return false
  return scrollPosition.value >= carousel.value.scrollWidth - carousel.value.clientWidth - 10
})

const scrollLeft = () => {
  if (carousel.value) {
    const scrollAmount = itemWidth * 4
    carousel.value.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    })
  }
}

const scrollRight = () => {
  if (carousel.value) {
    const scrollAmount = itemWidth * 4
    carousel.value.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    })
  }
}

const goToSlide = (index) => {
  if (carousel.value) {
    const scrollAmount = itemWidth * 4 * index
    carousel.value.scrollTo({
      left: scrollAmount,
      behavior: 'smooth'
    })
  }
}

const handleQuickView = (product) => {
  emit('quick-view', product)
}

const updateScrollPosition = () => {
  if (carousel.value) {
    scrollPosition.value = carousel.value.scrollLeft
  }
}

onMounted(() => {
  if (carousel.value) {
    carousel.value.addEventListener('scroll', updateScrollPosition)
  }
})
</script>

<style scoped>
.related-products {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
  margin-top: var(--spacing-3xl);
  padding-top: var(--spacing-3xl);
  border-top: 2px solid var(--neutral-700);
}

/* Header */
.section-header {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.section-title {
  margin: 0;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.section-subtitle {
  margin: 0;
  font-size: var(--text-base);
  color: var(--neutral-400);
}

/* Carousel Container */
.carousel-container {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.carousel {
  display: flex;
  gap: var(--spacing-lg);
  overflow-x: auto;
  scroll-behavior: smooth;
  flex: 1;
  padding: var(--spacing-sm) 0;
}

.carousel::-webkit-scrollbar {
  height: 6px;
}

.carousel::-webkit-scrollbar-track {
  background: var(--neutral-800);
  border-radius: var(--radius-full);
}

.carousel::-webkit-scrollbar-thumb {
  background: var(--neutral-600);
  border-radius: var(--radius-full);
}

.carousel::-webkit-scrollbar-thumb:hover {
  background: var(--neutral-500);
}

.carousel-item {
  flex-shrink: 0;
  width: 280px;
}

/* Navigation Buttons */
.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--primary-blue);
  color: white;
  border: none;
  font-size: var(--text-xl);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-btn:hover:not(:disabled) {
  background: var(--primary-blue-light);
  transform: translateY(-50%) scale(1.1);
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
}

.nav-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.prev-btn {
  left: 0;
}

.next-btn {
  right: 0;
}

/* Dots Indicator */
.carousel-dots {
  display: flex;
  justify-content: center;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--neutral-700);
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.dot:hover {
  background: var(--neutral-600);
}

.dot.active {
  background: var(--primary-blue);
  box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
}

/* View All Button */
.view-all {
  text-align: center;
  padding-top: var(--spacing-lg);
}

.view-all-btn {
  display: inline-block;
  padding: var(--spacing-md) var(--spacing-xl);
  background: var(--neutral-800);
  color: var(--neutral-300);
  border: 2px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  text-decoration: none;
  font-weight: var(--font-bold);
  transition: all var(--transition-fast);
}

.view-all-btn:hover {
  border-color: var(--primary-blue);
  background: rgba(59, 130, 246, 0.1);
  color: var(--primary-blue);
  transform: translateX(4px);
}

/* Responsive */
@media (max-width: 1024px) {
  .carousel-item {
    width: 240px;
  }
}

@media (max-width: 768px) {
  .carousel-container {
    gap: var(--spacing-md);
  }

  .carousel-item {
    width: 200px;
  }

  .nav-btn {
    width: 32px;
    height: 32px;
    font-size: var(--text-lg);
  }

  .carousel-dots {
    display: none;
  }
}
</style>

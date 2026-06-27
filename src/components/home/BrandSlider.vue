<template>
  <section class="brand-slider-section">
    <h2 class="section-title">Our Brands</h2>

    <div class="brand-carousel">
      <div class="brand-track" :style="{ transform: `translateX(${-slidePosition}px)` }">
        <div
          v-for="brand in productStore.brands"
          :key="brand.id"
          class="brand-item"
        >
          <div class="brand-logo">{{ brand.logo }}</div>
          <p class="brand-name">{{ brand.name }}</p>
        </div>
      </div>
    </div>

    <div class="brand-controls">
      <button class="control-dot" @click="autoScroll = !autoScroll">
        {{ autoScroll ? '⏸' : '▶️' }}
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()
const slidePosition = ref(0)
const autoScroll = ref(true)
const itemWidth = 200 + 24 // brand item width + gap
let autoPlayInterval = null

const totalWidth = computed(() => {
  return productStore.brands.length * itemWidth
})

const scroll = () => {
  slidePosition.value += 1
  if (slidePosition.value >= totalWidth.value) {
    slidePosition.value = 0
  }
}

const startAutoPlay = () => {
  if (autoPlayInterval) clearInterval(autoPlayInterval)
  autoPlayInterval = setInterval(() => {
    if (autoScroll.value) {
      scroll()
    }
  }, 50)
}

const stopAutoPlay = () => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
  }
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>

<style scoped>
.brand-slider-section {
  margin-bottom: var(--spacing-3xl);
  padding: var(--spacing-2xl);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(6, 182, 212, 0.05) 100%);
  border-radius: var(--radius-2xl);
  border: 1px solid var(--neutral-700);
}

.section-title {
  text-align: center;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  margin: 0 0 var(--spacing-2xl) 0;
  color: var(--primary-blue-light);
}

.brand-carousel {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: var(--radius-xl);
  background: var(--primary-darker);
  border: 1px solid var(--neutral-700);
  padding: var(--spacing-lg) 0;
}

.brand-track {
  display: flex;
  gap: var(--spacing-xl);
  transition: transform 0.1s linear;
  padding: 0 var(--spacing-xl);
}

.brand-item {
  flex: 0 0 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
  background: rgba(59, 130, 246, 0.05);
  border: 1px solid var(--neutral-800);
  transition: all var(--transition-base);
  cursor: pointer;
}

.brand-item:hover {
  background: rgba(59, 130, 246, 0.15);
  border-color: var(--primary-blue);
  transform: scale(1.05);
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.2);
}

.brand-logo {
  font-size: 3rem;
  margin-bottom: var(--spacing-md);
}

.brand-name {
  margin: 0;
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--neutral-50);
  text-align: center;
}

.brand-controls {
  display: flex;
  justify-content: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}

.control-dot {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--primary-blue);
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.control-dot:hover {
  background: var(--primary-blue-light);
  transform: scale(1.1);
}

/* Responsive */
@media (max-width: 768px) {
  .brand-slider-section {
    padding: var(--spacing-lg);
  }

  .section-title {
    font-size: var(--text-xl);
  }

  .brand-track {
    gap: var(--spacing-lg);
    padding: 0 var(--spacing-md);
  }

  .brand-item {
    flex: 0 0 160px;
    padding: var(--spacing-md);
  }

  .brand-logo {
    font-size: 2rem;
  }

  .brand-name {
    font-size: var(--text-sm);
  }
}
</style>

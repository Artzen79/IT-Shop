<template>
  <section class="hero-banner">
    <div class="hero-slider">
      <div
        v-for="(banner, index) in activeBanners"
        :key="banner.id"
        :class="['hero-slide', { active: index === currentSlide }]"
        :style="{ backgroundImage: `url(${banner.image})` }"
      >
        <div class="hero-content">
          <h1 class="hero-title">{{ banner.title }}</h1>
          <p class="hero-subtitle">{{ banner.subtitle }}</p>
          <router-link :to="banner.link" class="hero-btn">
            Shop Now
          </router-link>
        </div>
      </div>

      <!-- Navigation Dots -->
      <div class="hero-dots">
        <button
          v-for="(_, index) in activeBanners"
          :key="index"
          :class="['dot', { active: index === currentSlide }]"
          @click="currentSlide = index"
          aria-label="Go to slide"
        />
      </div>

      <!-- Arrow Controls -->
      <button class="hero-nav prev" @click="prevSlide" aria-label="Previous slide">
        ❮
      </button>
      <button class="hero-nav next" @click="nextSlide" aria-label="Next slide">
        ❯
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()
const currentSlide = ref(0)
let autoPlayInterval = null

const activeBanners = computed(() =>
  productStore.banners.filter(b => b.active)
)

const nextSlide = () => {
  if (activeBanners.value.length > 0) {
    currentSlide.value = (currentSlide.value + 1) % activeBanners.value.length
  }
}

const prevSlide = () => {
  if (activeBanners.value.length > 0) {
    currentSlide.value =
      (currentSlide.value - 1 + activeBanners.value.length) % activeBanners.value.length
  }
}

const startAutoPlay = () => {
  autoPlayInterval = setInterval(() => {
    nextSlide()
  }, 5000) // Change slide every 5 seconds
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
.hero-banner {
  width: 100%;
  margin-bottom: var(--spacing-3xl);
}

.hero-slider {
  position: relative;
  width: 100%;
  height: 500px;
  border-radius: var(--radius-2xl);
  overflow: hidden;
  background: var(--primary-darker);
  border: 1px solid var(--neutral-700);
}

.hero-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  opacity: 0;
  transition: opacity 1s ease-in-out;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-slide::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.7) 0%, rgba(59, 130, 246, 0.3) 100%);
  z-index: 1;
}

.hero-slide.active {
  opacity: 1;
  z-index: 2;
}

.hero-content {
  position: relative;
  z-index: 3;
  text-align: center;
  color: white;
  max-width: 600px;
  padding: var(--spacing-xl);
}

.hero-title {
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  margin: 0 0 var(--spacing-md) 0;
  animation: slideInUp 0.8s ease-out;
}

.hero-subtitle {
  font-size: var(--text-lg);
  margin: 0 0 var(--spacing-xl) 0;
  color: var(--neutral-200);
  animation: slideInUp 0.8s ease-out 0.2s both;
}

.hero-btn {
  display: inline-block;
  padding: var(--spacing-md) var(--spacing-xl);
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--accent-cyan) 100%);
  color: white;
  border-radius: var(--radius-lg);
  text-decoration: none;
  font-weight: var(--font-bold);
  transition: all var(--transition-fast);
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
  animation: slideInUp 0.8s ease-out 0.4s both;
}

.hero-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 30px rgba(59, 130, 246, 0.6);
}

/* Navigation */
.hero-dots {
  position: absolute;
  bottom: var(--spacing-lg);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: var(--spacing-md);
  z-index: 10;
}

.dot {
  width: 12px;
  height: 12px;
  background: rgba(255, 255, 255, 0.5);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.dot:hover,
.dot.active {
  background: white;
  transform: scale(1.2);
}

.hero-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  background: rgba(59, 130, 246, 0.7);
  border: none;
  color: white;
  font-size: var(--text-2xl);
  cursor: pointer;
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-nav:hover {
  background: var(--primary-blue);
  transform: translateY(-50%) scale(1.1);
}

.hero-nav.prev {
  left: var(--spacing-lg);
}

.hero-nav.next {
  right: var(--spacing-lg);
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .hero-slider {
    height: 300px;
  }

  .hero-title {
    font-size: var(--text-2xl);
  }

  .hero-subtitle {
    font-size: var(--text-base);
  }

  .hero-btn {
    padding: var(--spacing-sm) var(--spacing-lg);
    font-size: var(--text-sm);
  }

  .hero-nav {
    width: 40px;
    height: 40px;
    font-size: var(--text-lg);
  }
}
</style>

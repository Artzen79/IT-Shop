<template>
  <section class="flash-sale-section">
    <div class="flash-sale-header">
      <div class="header-content">
        <h2 class="section-title">⚡ Flash Sale</h2>
        <p class="section-subtitle">Limited time offers - ends today!</p>
      </div>
      <div v-if="activeFlashSale" class="timer">
        <div class="time-unit">
          <div class="time-value">{{ timer.hours }}</div>
          <div class="time-label">Hours</div>
        </div>
        <span class="time-sep">:</span>
        <div class="time-unit">
          <div class="time-value">{{ timer.minutes }}</div>
          <div class="time-label">Min</div>
        </div>
        <span class="time-sep">:</span>
        <div class="time-unit">
          <div class="time-value">{{ timer.seconds }}</div>
          <div class="time-label">Sec</div>
        </div>
      </div>
    </div>

    <div v-if="flashSaleProducts.length > 0" class="flash-sale-grid">
      <router-link
        v-for="product in flashSaleProducts.slice(0, 4)"
        :key="product.id"
        :to="`/product/${product.id}`"
        class="flash-product-card"
      >
        <div class="flash-product-image">
          <img :src="product.images[0]" :alt="product.name" />
          <div class="flash-badge">FLASH</div>
          <div class="discount-percent">-{{ product.discount }}%</div>
        </div>

        <div class="flash-product-info">
          <h3 class="product-name">{{ product.name }}</h3>

          <div class="price-section">
            <span class="original-price">฿{{ product.price.toLocaleString() }}</span>
            <span class="flash-price">
              ฿{{ Math.round(product.price * (1 - product.discount / 100)).toLocaleString() }}
            </span>
          </div>

          <div class="savings">
            ประหยัด ฿{{ Math.round(product.price * product.discount / 100).toLocaleString() }}
          </div>

          <div class="product-stock" :class="{ 'low-stock': product.stock <= 3 }">
            {{ product.stock }} in stock
          </div>
        </div>
      </router-link>
    </div>

    <div v-else class="no-sales">
      <p>No flash sales at the moment</p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()
const timer = ref({ hours: 0, minutes: 0, seconds: 0 })
let timerInterval = null

// Get flash sale products (products with high discount)
const flashSaleProducts = computed(() => {
  return productStore.products.filter(p => p.discount >= 10).slice(0, 4)
})

// Get active flash sale promotion
const activeFlashSale = computed(() => {
  return productStore.promotions.find(
    p => p.title.toLowerCase().includes('flash') && p.active
  )
})

const updateTimer = () => {
  const now = new Date()
  const endOfDay = new Date()
  endOfDay.setHours(23, 59, 59, 999)

  const diff = endOfDay - now
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)

  timer.value = {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  }
}

onMounted(() => {
  updateTimer()
  timerInterval = setInterval(updateTimer, 1000)
})

onUnmounted(() => {
  if (timerInterval) {
    clearInterval(timerInterval)
  }
})
</script>

<style scoped>
.flash-sale-section {
  margin-bottom: var(--spacing-3xl);
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
  padding: var(--spacing-2xl);
  border-radius: var(--radius-2xl);
  border: 1px solid var(--danger);
  position: relative;
  overflow: hidden;
}

.flash-sale-section::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(239, 68, 68, 0.1) 0%, transparent 70%);
  pointer-events: none;
}

.flash-sale-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-2xl);
  position: relative;
  z-index: 1;
  gap: var(--spacing-2xl);
}

.header-content {
  flex: 1;
}

.section-title {
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  margin: 0 0 var(--spacing-md) 0;
  color: var(--danger);
  animation: pulse 1s ease-in-out infinite;
}

.section-subtitle {
  font-size: var(--text-base);
  color: var(--neutral-400);
  margin: 0;
}

.timer {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  background: rgba(239, 68, 68, 0.2);
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
  border: 2px solid var(--danger);
}

.time-unit {
  text-align: center;
}

.time-value {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--danger);
}

.time-label {
  font-size: var(--text-xs);
  color: var(--neutral-400);
  margin-top: 2px;
}

.time-sep {
  font-size: var(--text-2xl);
  color: var(--danger);
  font-weight: var(--font-bold);
}

.flash-sale-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-lg);
  position: relative;
  z-index: 1;
}

.flash-product-card {
  display: flex;
  flex-direction: column;
  background: var(--primary-darker);
  border: 2px solid var(--danger);
  border-radius: var(--radius-xl);
  overflow: hidden;
  text-decoration: none;
  transition: all var(--transition-base);
  cursor: pointer;
}

.flash-product-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 30px rgba(239, 68, 68, 0.3);
  border-color: var(--warning);
}

.flash-product-image {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: var(--neutral-800);
}

.flash-product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.flash-product-card:hover .flash-product-image img {
  transform: scale(1.1);
}

.flash-badge {
  position: absolute;
  top: var(--spacing-md);
  left: var(--spacing-md);
  background: linear-gradient(135deg, var(--danger) 0%, var(--warning) 100%);
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  font-size: var(--text-xs);
  z-index: 5;
  animation: bounce 1s infinite;
}

.discount-percent {
  position: absolute;
  top: var(--spacing-md);
  right: var(--spacing-md);
  background: var(--success);
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  font-size: var(--text-sm);
  z-index: 5;
}

.flash-product-info {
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
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.price-section {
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

.flash-price {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  color: var(--danger);
}

.savings {
  font-size: var(--text-sm);
  color: var(--success);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-md);
}

.product-stock {
  font-size: var(--text-xs);
  color: var(--neutral-400);
  margin-top: auto;
  padding: var(--spacing-sm);
  background: rgba(59, 130, 246, 0.1);
  border-radius: var(--radius-lg);
  text-align: center;
}

.product-stock.low-stock {
  background: rgba(239, 68, 68, 0.1);
  color: var(--danger);
  font-weight: var(--font-bold);
}

.no-sales {
  text-align: center;
  padding: var(--spacing-2xl);
  color: var(--neutral-400);
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .flash-sale-header {
    flex-direction: column;
    text-align: center;
  }

  .flash-sale-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
}

@media (max-width: 768px) {
  .flash-sale-section {
    padding: var(--spacing-lg);
  }

  .section-title {
    font-size: var(--text-2xl);
  }

  .timer {
    width: 100%;
    justify-content: space-around;
    padding: var(--spacing-md);
  }

  .flash-sale-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-md);
  }

  .flash-product-image {
    height: 150px;
  }
}
</style>

<template>
  <section class="promotion-section">
    <div class="promotion-grid">
      <div
        v-for="promo in activePromotions"
        :key="promo.id"
        class="promotion-card"
      >
        <div class="promo-content">
          <h3 class="promo-title">{{ promo.title }}</h3>
          <p class="promo-description">{{ promo.description }}</p>
          <div class="promo-highlight">
            <span class="discount-value">{{ promo.discount }}%</span>
            <span class="discount-label">OFF</span>
          </div>
        </div>

        <div class="promo-visual">
          <div v-for="i in 3" :key="i" class="floating-icon">
            🎁
          </div>
        </div>

        <button class="shop-now-btn" @click="shopNow(promo)">
          Shop Now →
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()
const router = useRouter()

const activePromotions = computed(() => {
  return productStore.promotions.filter(p => p.active).slice(0, 2)
})

const shopNow = (promo) => {
  if (promo.productIds && promo.productIds.length > 0) {
    router.push({
      name: 'products',
      query: { sort: 'featured' }
    })
  }
}
</script>

<style scoped>
.promotion-section {
  margin-bottom: var(--spacing-3xl);
}

.promotion-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-xl);
}

.promotion-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: var(--spacing-2xl);
  border-radius: var(--radius-2xl);
  overflow: hidden;
  border: 2px solid var(--neutral-700);
  transition: all var(--transition-base);
  cursor: pointer;
  min-height: 250px;

  /* Random background gradient for each promo */
  background: linear-gradient(
    135deg,
    rgba(59, 130, 246, 0.2) 0%,
    rgba(168, 85, 247, 0.2) 100%
  );
}

.promotion-card:nth-child(2) {
  background: linear-gradient(
    135deg,
    rgba(6, 182, 212, 0.2) 0%,
    rgba(59, 130, 246, 0.2) 100%
  );
}

.promotion-card:hover {
  transform: translateY(-8px);
  border-color: var(--primary-blue);
  box-shadow: 0 20px 40px rgba(59, 130, 246, 0.3);
}

.promo-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-bottom: var(--spacing-lg);
}

.promo-title {
  margin: 0 0 var(--spacing-sm) 0;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  background: linear-gradient(135deg, var(--primary-blue-light) 0%, var(--accent-cyan) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.promo-description {
  margin: 0;
  font-size: var(--text-base);
  color: var(--neutral-300);
  line-height: var(--line-height-normal);
}

.promo-highlight {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-md);
  margin-top: auto;
  margin-bottom: var(--spacing-lg);
}

.discount-value {
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  color: var(--danger);
}

.discount-label {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--neutral-300);
}

.promo-visual {
  position: absolute;
  top: var(--spacing-lg);
  right: var(--spacing-lg);
  display: flex;
  gap: var(--spacing-md);
  opacity: 0.1;
}

.floating-icon {
  font-size: 3rem;
  animation: float 3s ease-in-out infinite;
}

.floating-icon:nth-child(1) {
  animation-delay: 0s;
}

.floating-icon:nth-child(2) {
  animation-delay: 0.5s;
}

.floating-icon:nth-child(3) {
  animation-delay: 1s;
}

.shop-now-btn {
  align-self: flex-start;
  padding: var(--spacing-md) var(--spacing-xl);
  background: var(--primary-blue);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-size: var(--text-base);
}

.shop-now-btn:hover {
  background: var(--primary-blue-light);
  transform: translateX(4px);
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .promotion-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .promotion-card {
    padding: var(--spacing-lg);
    min-height: 200px;
  }

  .promo-title {
    font-size: var(--text-xl);
  }

  .promo-description {
    font-size: var(--text-sm);
  }

  .discount-value {
    font-size: var(--text-3xl);
  }

  .promo-visual {
    display: none;
  }
}
</style>

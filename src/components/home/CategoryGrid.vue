<template>
  <section class="category-section">
    <div class="section-header">
      <h2 class="section-title">Shop by Category</h2>
      <p class="section-subtitle">Browse our wide range of IT products</p>
    </div>

    <div class="category-grid">
      <router-link
        v-for="category in productStore.categories"
        :key="category.id"
        :to="`/products?category=${category.id}`"
        class="category-card"
      >
        <div class="category-icon">{{ category.icon }}</div>
        <h3 class="category-name">{{ category.name }}</h3>
        <span class="category-count">
          {{ getCategoryProductCount(category.id) }} items
        </span>
      </router-link>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()

const getCategoryProductCount = (categoryId) => {
  return productStore.products.filter(p => p.category === categoryId).length
}
</script>

<style scoped>
.category-section {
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

.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--spacing-lg);
}

.category-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl);
  background: linear-gradient(135deg, var(--primary-darker) 0%, rgba(59, 130, 246, 0.1) 100%);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-xl);
  text-decoration: none;
  transition: all var(--transition-base);
  cursor: pointer;
  gap: var(--spacing-md);
}

.category-card:hover {
  transform: translateY(-8px);
  border-color: var(--primary-blue);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(6, 182, 212, 0.1) 100%);
  box-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
}

.category-icon {
  font-size: 3rem;
  animation: bounce 2s infinite;
}

.category-card:hover .category-icon {
  transform: scale(1.1);
}

.category-name {
  margin: 0;
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--neutral-50);
  text-align: center;
  transition: color var(--transition-fast);
}

.category-card:hover .category-name {
  color: var(--primary-blue-light);
}

.category-count {
  font-size: var(--text-sm);
  color: var(--neutral-400);
  transition: color var(--transition-fast);
}

.category-card:hover .category-count {
  color: var(--accent-cyan);
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .category-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
}

@media (max-width: 768px) {
  .section-title {
    font-size: var(--text-2xl);
  }

  .category-grid {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: var(--spacing-md);
  }

  .category-card {
    padding: var(--spacing-lg);
  }

  .category-icon {
    font-size: 2rem;
  }

  .category-name {
    font-size: var(--text-base);
  }
}
</style>

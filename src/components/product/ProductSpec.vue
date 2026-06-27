<template>
  <div class="product-spec">
    <h2 class="spec-title">Technical Specifications</h2>

    <div v-if="specs.length > 0" class="specs-container">
      <div 
        v-for="(spec, index) in specs" 
        :key="index"
        class="spec-row"
        :class="{ alternated: index % 2 === 1 }"
      >
        <div class="spec-label">
          <span class="icon">⚙️</span>
          {{ spec.key }}
        </div>
        <div class="spec-value">{{ spec.value }}</div>
      </div>
    </div>

    <div v-else class="empty-specs">
      <p>No specifications available</p>
    </div>

    <!-- Additional Info -->
    <div class="additional-info">
      <div class="info-item">
        <span class="info-icon">📦</span>
        <div class="info-content">
          <p class="info-label">Packaging</p>
          <p class="info-value">Standard box with protective packaging</p>
        </div>
      </div>

      <div class="info-item">
        <span class="info-icon">🛡️</span>
        <div class="info-content">
          <p class="info-label">Warranty</p>
          <p class="info-value">2 Years manufacturer warranty</p>
        </div>
      </div>

      <div class="info-item">
        <span class="info-icon">✓</span>
        <div class="info-content">
          <p class="info-label">Authenticity</p>
          <p class="info-value">100% Original guaranteed</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const specs = computed(() => {
  if (!props.product.specification) {
    return []
  }

  return Object.entries(props.product.specification).map(([key, value]) => ({
    key: formatKey(key),
    value: formatValue(value)
  }))
})

const formatKey = (key) => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .trim()
}

const formatValue = (value) => {
  if (Array.isArray(value)) {
    return value.join(', ')
  }
  return String(value)
}
</script>

<style scoped>
.product-spec {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.spec-title {
  margin: 0;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
  padding-bottom: var(--spacing-lg);
  border-bottom: 2px solid var(--neutral-700);
}

/* Specs Container */
.specs-container {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--neutral-800);
}

.spec-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-lg);
  padding: var(--spacing-lg);
  border-bottom: 1px solid var(--neutral-700);
  transition: background var(--transition-fast);
}

.spec-row:last-child {
  border-bottom: none;
}

.spec-row.alternated {
  background: rgba(59, 130, 246, 0.05);
}

.spec-row:hover {
  background: rgba(59, 130, 246, 0.1);
}

.spec-label {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--accent-cyan);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.icon {
  font-size: var(--text-lg);
}

.spec-value {
  display: flex;
  align-items: center;
  font-size: var(--text-sm);
  color: var(--neutral-300);
}

/* Empty State */
.empty-specs {
  text-align: center;
  padding: var(--spacing-3xl);
  color: var(--neutral-500);
}

/* Additional Info */
.additional-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
  margin-top: var(--spacing-xl);
  padding-top: var(--spacing-xl);
  border-top: 1px solid var(--neutral-700);
}

.info-item {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.info-item:hover {
  border-color: var(--primary-blue);
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.2);
}

.info-icon {
  font-size: var(--text-2xl);
  flex-shrink: 0;
}

.info-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.info-label {
  margin: 0;
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--neutral-200);
}

.info-value {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--neutral-400);
}

/* Responsive */
@media (max-width: 768px) {
  .spec-row {
    grid-template-columns: 1fr;
    gap: var(--spacing-md);
  }

  .additional-info {
    grid-template-columns: 1fr;
  }
}
</style>

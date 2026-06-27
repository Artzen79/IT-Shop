<template>
  <nav class="layout-breadcrumb" aria-label="breadcrumb">
    <ol class="breadcrumb-list">
      <!-- Home is always the starting point -->
      <li class="breadcrumb-item">
        <router-link to="/" class="breadcrumb-link">
          Home
        </router-link>
      </li>

      <!-- Dynamic crumbs passed via props -->
      <li 
        v-for="(item, index) in items" 
        :key="index" 
        class="breadcrumb-item"
        :class="{ active: index === items.length - 1 }"
      >
        <span class="breadcrumb-separator">❯</span>
        
        <router-link 
          v-if="item.to && index < items.length - 1" 
          :to="item.to" 
          class="breadcrumb-link"
        >
          {{ item.label }}
        </router-link>
        <span v-else class="breadcrumb-current">
          {{ item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
    // Expected format: [{ label: 'Products', to: '/products' }, { label: 'AMD Ryzen 9' }]
    default: () => []
  }
})
</script>

<style scoped>
.layout-breadcrumb {
  margin-bottom: var(--spacing-xl);
  font-size: var(--text-sm);
}

.breadcrumb-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  list-style: none;
  padding: 0;
  margin: 0;
  gap: var(--spacing-sm);
}

.breadcrumb-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.breadcrumb-link {
  color: var(--primary-blue-light);
  text-decoration: none;
  font-weight: var(--font-medium);
  transition: all var(--transition-fast);
}

.breadcrumb-link:hover {
  color: var(--accent-cyan);
  text-shadow: 0 0 8px rgba(6, 182, 212, 0.4);
}

.breadcrumb-separator {
  color: var(--neutral-600);
  font-size: 0.75rem;
  user-select: none;
}

.breadcrumb-current {
  color: var(--neutral-400);
  font-weight: var(--font-normal);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 250px; /* Prevent long names from stretching layout */
}

@media (max-width: 768px) {
  .breadcrumb-current {
    max-width: 150px;
  }
}
</style>

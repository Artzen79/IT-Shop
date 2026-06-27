<template>
  <div :class="['loading', `loading-${size}`, { 'loading-full': fullscreen }]">
    <div class="spinner"></div>
    <p v-if="text" class="loading-text">{{ text }}</p>
  </div>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    default: '',
  },
  size: {
    type: String,
    default: 'md',
    validator: (val) => ['sm', 'md', 'lg'].includes(val),
  },
  fullscreen: {
    type: Boolean,
    default: false,
  },
})
</script>

<style scoped>
.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-lg);
}

.loading-full {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(15, 23, 42, 0.9);
  z-index: 100;
}

.spinner {
  border: 4px solid var(--neutral-700);
  border-top: 4px solid var(--primary-blue);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loading-sm .spinner {
  width: 24px;
  height: 24px;
}

.loading-md .spinner {
  width: 40px;
  height: 40px;
}

.loading-lg .spinner {
  width: 56px;
  height: 56px;
}

.loading-text {
  font-size: var(--text-base);
  color: var(--neutral-300);
  font-weight: var(--font-medium);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>

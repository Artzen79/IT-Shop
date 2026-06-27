<template>
  <div :class="['card', { 'card-hover': hoverable }, customClass]">
    <div v-if="$slots.header" class="card-header">
      <slot name="header" />
    </div>

    <div class="card-body">
      <slot />
    </div>

    <div v-if="$slots.footer" class="card-footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  hoverable: {
    type: Boolean,
    default: false,
  },
  customClass: {
    type: String,
    default: '',
  },
})
</script>

<style scoped>
.card {
  background: var(--primary-darker);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
}

.card-hover:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg), 0 0 20px rgba(59, 130, 246, 0.2);
  border-color: var(--primary-blue);
}

.card-header {
  padding: var(--spacing-lg);
  border-bottom: 1px solid var(--neutral-700);
}

.card-body {
  padding: var(--spacing-lg);
}

.card-footer {
  padding: var(--spacing-lg);
  border-top: 1px solid var(--neutral-700);
  background: rgba(59, 130, 246, 0.05);
}

/* Responsive */
@media (max-width: 768px) {
  .card-header,
  .card-body,
  .card-footer {
    padding: var(--spacing-md);
  }
}
</style>

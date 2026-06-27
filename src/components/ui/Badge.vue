<template>
  <span :class="['badge', `badge-${variant}`, `badge-${size}`, customClass]">
    <slot />
  </span>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (val) => ['primary', 'secondary', 'success', 'danger', 'warning', 'info'].includes(val),
  },
  size: {
    type: String,
    default: 'md',
    validator: (val) => ['sm', 'md', 'lg'].includes(val),
  },
  customClass: {
    type: String,
    default: '',
  },
})
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-semibold);
  border-radius: var(--radius-full);
  white-space: nowrap;
}

/* Sizes */
.badge-sm {
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
}

.badge-md {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
}

.badge-lg {
  padding: var(--spacing-md) var(--spacing-lg);
  font-size: var(--text-base);
}

/* Variants */
.badge-primary {
  background: var(--primary-blue);
  color: white;
  box-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
}

.badge-secondary {
  background: var(--neutral-600);
  color: var(--neutral-50);
}

.badge-success {
  background: var(--success);
  color: white;
}

.badge-danger {
  background: var(--danger);
  color: white;
}

.badge-warning {
  background: var(--warning);
  color: white;
}

.badge-info {
  background: var(--accent-cyan);
  color: white;
}
</style>

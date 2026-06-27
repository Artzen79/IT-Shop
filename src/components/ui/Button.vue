<template>
  <button
    :class="[
      'btn',
      `btn-${variant}`,
      `btn-${size}`,
      { 'btn-block': block },
      { 'btn-disabled': disabled },
      customClass
    ]"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <span v-if="loading" class="btn-spinner"></span>
    <slot />
  </button>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (val) => ['primary', 'secondary', 'success', 'danger', 'warning', 'outline'].includes(val),
  },
  size: {
    type: String,
    default: 'md',
    validator: (val) => ['sm', 'md', 'lg'].includes(val),
  },
  block: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  customClass: {
    type: String,
    default: '',
  },
})

defineEmits(['click'])
</script>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  font-weight: var(--font-semibold);
  border: none;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  text-decoration: none;
  user-select: none;
  font-family: var(--font-family-sans);
}

/* Sizes */
.btn-sm {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  height: 32px;
}

.btn-md {
  padding: var(--spacing-md) var(--spacing-lg);
  font-size: var(--text-base);
  height: 40px;
}

.btn-lg {
  padding: var(--spacing-lg) var(--spacing-xl);
  font-size: var(--text-lg);
  height: 48px;
}

/* Variants */
.btn-primary {
  background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%);
  color: white;
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.3);
}

.btn-primary:hover:not(.btn-disabled) {
  transform: translateY(-2px);
  box-shadow: 0 0 25px rgba(59, 130, 246, 0.5);
}

.btn-secondary {
  background: var(--neutral-700);
  color: var(--neutral-50);
}

.btn-secondary:hover:not(.btn-disabled) {
  background: var(--neutral-600);
  transform: translateY(-2px);
}

.btn-success {
  background: var(--success);
  color: white;
}

.btn-success:hover:not(.btn-disabled) {
  filter: brightness(1.1);
  transform: translateY(-2px);
}

.btn-danger {
  background: var(--danger);
  color: white;
}

.btn-danger:hover:not(.btn-disabled) {
  filter: brightness(1.1);
  transform: translateY(-2px);
}

.btn-warning {
  background: var(--warning);
  color: white;
}

.btn-warning:hover:not(.btn-disabled) {
  filter: brightness(1.1);
  transform: translateY(-2px);
}

.btn-outline {
  background: transparent;
  color: var(--primary-blue);
  border: 2px solid var(--primary-blue);
}

.btn-outline:hover:not(.btn-disabled) {
  background: rgba(59, 130, 246, 0.1);
  transform: translateY(-2px);
}

/* Block */
.btn-block {
  width: 100%;
}

/* Disabled */
.btn-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Loading Spinner */
.btn-spinner {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .btn-lg {
    padding: var(--spacing-md) var(--spacing-lg);
    font-size: var(--text-base);
    height: 40px;
  }
}
</style>

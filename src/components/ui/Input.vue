<template>
  <div class="input-wrapper">
    <label v-if="label" :for="id" class="input-label">
      {{ label }}
      <span v-if="required" class="required">*</span>
    </label>

    <input
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="[
        'input',
        { 'input-error': error },
        { 'input-disabled': disabled },
        customClass
      ]"
      @input="$emit('update:modelValue', $event.target.value)"
      @blur="$emit('blur')"
      @focus="$emit('focus')"
    />

    <p v-if="error" class="input-error-msg">{{ error }}</p>
    <p v-else-if="hint" class="input-hint">{{ hint }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  type: {
    type: String,
    default: 'text',
  },
  placeholder: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: '',
  },
  error: {
    type: String,
    default: '',
  },
  hint: {
    type: String,
    default: '',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  required: {
    type: Boolean,
    default: false,
  },
  customClass: {
    type: String,
    default: '',
  },
})

defineEmits(['update:modelValue', 'blur', 'focus'])

const id = ref(`input-${Math.random().toString(36).substr(2, 9)}`)
</script>

<style scoped>
.input-wrapper {
  width: 100%;
}

.input-label {
  display: block;
  margin-bottom: var(--spacing-sm);
  font-weight: var(--font-medium);
  color: var(--neutral-200);
  font-size: var(--text-sm);
}

.required {
  color: var(--danger);
}

.input {
  width: 100%;
  padding: var(--spacing-md);
  background: var(--primary-darker);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  color: var(--neutral-50);
  font-size: var(--text-base);
  font-family: var(--font-family-sans);
  transition: all var(--transition-fast);
}

.input:focus {
  outline: none;
  border-color: var(--primary-blue);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  background: rgba(59, 130, 246, 0.05);
}

.input:hover:not(.input-disabled):not(.input-error) {
  border-color: var(--primary-blue);
}

.input-error {
  border-color: var(--danger);
}

.input-error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.input-disabled {
  background: var(--neutral-800);
  opacity: 0.5;
  cursor: not-allowed;
}

.input::placeholder {
  color: var(--neutral-500);
}

.input-error-msg {
  margin-top: var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--danger);
}

.input-hint {
  margin-top: var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--neutral-500);
}

/* Responsive */
@media (max-width: 768px) {
  .input {
    font-size: 16px; /* Prevent zoom on mobile */
  }
}
</style>

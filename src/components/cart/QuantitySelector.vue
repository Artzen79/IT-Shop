<template>
  <div class="quantity-selector">
    <button 
      class="qty-btn decrease"
      @click="decrease"
      :disabled="value <= 1"
      title="Decrease quantity"
    >
      −
    </button>

    <input 
      :value="value"
      type="number"
      class="qty-input"
      :min="1"
      :max="max"
      @change="handleChange"
      @blur="validateInput"
    />

    <button 
      class="qty-btn increase"
      @click="increase"
      :disabled="value >= max"
      title="Increase quantity"
    >
      +
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  value: {
    type: Number,
    required: true,
    validator: (val) => val >= 1
  },
  max: {
    type: Number,
    default: 10
  },
  min: {
    type: Number,
    default: 1
  }
})

const emit = defineEmits(['change'])

const localValue = ref(props.value)

const canDecrease = computed(() => localValue.value > props.min)
const canIncrease = computed(() => localValue.value < props.max)

const decrease = () => {
  if (canDecrease.value) {
    localValue.value--
    emit('change', localValue.value)
  }
}

const increase = () => {
  if (canIncrease.value) {
    localValue.value++
    emit('change', localValue.value)
  }
}

const handleChange = (e) => {
  const newValue = parseInt(e.target.value) || props.min
  validateAndEmit(newValue)
}

const validateInput = (e) => {
  const newValue = parseInt(e.target.value) || props.min
  validateAndEmit(newValue)
}

const validateAndEmit = (newValue) => {
  if (newValue < props.min) {
    localValue.value = props.min
  } else if (newValue > props.max) {
    localValue.value = props.max
  } else {
    localValue.value = newValue
  }
  emit('change', localValue.value)
}
</script>

<style scoped>
.quantity-selector {
  display: flex;
  align-items: center;
  gap: 0;
  background: var(--neutral-900);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.qty-btn {
  flex: 0 0 32px;
  height: 32px;
  background: transparent;
  border: none;
  color: var(--neutral-300);
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-btn:hover:not(:disabled) {
  background: var(--neutral-800);
  color: var(--primary-blue);
}

.qty-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.qty-input {
  flex: 1;
  width: 50px;
  height: 32px;
  background: transparent;
  border: none;
  border-left: 1px solid var(--neutral-700);
  border-right: 1px solid var(--neutral-700);
  color: var(--neutral-100);
  text-align: center;
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  padding: 0;
}

.qty-input::-webkit-outer-spin-button,
.qty-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.qty-input[type='number'] {
  -moz-appearance: textfield;
}

.qty-input:focus {
  outline: none;
  background: rgba(59, 130, 246, 0.1);
}
</style>

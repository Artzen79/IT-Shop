<template>
  <div class="search-container">
    <div class="search-wrapper">
      <input
        type="text"
        placeholder="Search products..."
        :value="modelValue"
        class="search-input"
        @input="$emit('update:modelValue', $event.target.value)"
        @keyup.enter="$emit('search')"
      />
      <button class="search-btn" @click="$emit('search')">
        🔍
      </button>
    </div>
    
    <div v-if="showSuggestions && suggestions.length > 0" class="suggestions">
      <button
        v-for="(suggestion, index) in suggestions"
        :key="index"
        class="suggestion-item"
        @click="selectSuggestion(suggestion)"
      >
        {{ suggestion }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  suggestions: {
    type: Array,
    default: () => [],
  },
  showSuggestions: {
    type: Boolean,
    default: true,
  },
})

defineEmits(['update:modelValue', 'search'])

const emit = defineEmits(['update:modelValue', 'search'])

const selectSuggestion = (suggestion) => {
  emit('update:modelValue', suggestion)
  emit('search')
}
</script>

<style scoped>
.search-container {
  position: relative;
  width: 100%;
  max-width: 400px;
}

.search-wrapper {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  background: var(--primary-darker);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-full);
  padding: var(--spacing-sm);
  transition: all var(--transition-fast);
}

.search-wrapper:focus-within {
  border-color: var(--primary-blue);
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.2);
}

.search-input {
  flex: 1;
  background: transparent;
  border: none;
  color: var(--neutral-50);
  font-size: var(--text-base);
  outline: none;
  padding: var(--spacing-md);
}

.search-input::placeholder {
  color: var(--neutral-500);
}

.search-btn {
  background: var(--primary-blue);
  border: none;
  border-radius: var(--radius-full);
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1.2rem;
  transition: all var(--transition-fast);
}

.search-btn:hover {
  background: var(--primary-blue-light);
  transform: scale(1.05);
}

.suggestions {
  position: absolute;
  top: calc(100% + var(--spacing-sm));
  left: 0;
  right: 0;
  background: var(--primary-darker);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  max-height: 200px;
  overflow-y: auto;
  z-index: var(--z-dropdown);
  box-shadow: var(--shadow-lg);
}

.suggestion-item {
  width: 100%;
  padding: var(--spacing-md) var(--spacing-lg);
  background: transparent;
  border: none;
  color: var(--neutral-50);
  text-align: left;
  cursor: pointer;
  transition: all var(--transition-fast);
  font-size: var(--text-sm);
  border-bottom: 1px solid var(--neutral-800);
}

.suggestion-item:last-child {
  border-bottom: none;
}

.suggestion-item:hover {
  background: rgba(59, 130, 246, 0.1);
  color: var(--primary-blue-light);
}

/* Responsive */
@media (max-width: 768px) {
  .search-container {
    max-width: 100%;
  }

  .search-input {
    font-size: 16px; /* Prevent zoom on mobile */
  }
}
</style>

<template>
  <div class="pagination">
    <button
      class="pagination-btn"
      :disabled="currentPage === 1"
      @click="$emit('update:modelValue', currentPage - 1)"
    >
      ← Previous
    </button>

    <div class="pagination-pages">
      <button
        v-for="page in visiblePages"
        :key="page"
        :class="['pagination-page', { active: page === currentPage }]"
        @click="$emit('update:modelValue', page)"
      >
        {{ page }}
      </button>
    </div>

    <button
      class="pagination-btn"
      :disabled="currentPage === totalPages"
      @click="$emit('update:modelValue', currentPage + 1)"
    >
      Next →
    </button>

    <div v-if="showInfo" class="pagination-info">
      Page {{ currentPage }} of {{ totalPages }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Number,
    required: true,
  },
  totalPages: {
    type: Number,
    required: true,
  },
  maxVisible: {
    type: Number,
    default: 7,
  },
  showInfo: {
    type: Boolean,
    default: true,
  },
})

defineEmits(['update:modelValue'])

const currentPage = computed(() => props.modelValue)

const visiblePages = computed(() => {
  const pages = []
  const { totalPages, maxVisible } = props
  const current = currentPage.value

  let start = Math.max(1, current - Math.floor(maxVisible / 2))
  let end = Math.min(totalPages, start + maxVisible - 1)

  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  return pages
})
</script>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  flex-wrap: wrap;
}

.pagination-btn,
.pagination-page {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--primary-darker);
  border: 1px solid var(--neutral-700);
  color: var(--neutral-50);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-weight: var(--font-medium);
}

.pagination-btn:hover:not(:disabled),
.pagination-page:hover {
  background: var(--primary-blue);
  border-color: var(--primary-blue);
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination-page.active {
  background: var(--primary-blue);
  border-color: var(--primary-blue);
  color: white;
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.3);
}

.pagination-pages {
  display: flex;
  gap: var(--spacing-sm);
}

.pagination-info {
  font-size: var(--text-sm);
  color: var(--neutral-400);
  min-width: 150px;
  text-align: center;
}

/* Responsive */
@media (max-width: 768px) {
  .pagination {
    gap: var(--spacing-sm);
  }

  .pagination-btn,
  .pagination-page {
    padding: var(--spacing-xs) var(--spacing-sm);
    font-size: var(--text-sm);
  }

  .pagination-info {
    width: 100%;
  }
}
</style>

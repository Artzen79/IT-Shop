<template>
  <button
    class="favorite-btn"
    :class="{ active: isFavorited, [variant]: true, [size]: true }"
    @click="toggle"
    :title="isFavorited ? 'Remove from favorites' : 'Add to favorites'"
    :disabled="disabled"
  >
    <span class="heart-icon">❤️</span>
    <span v-if="showLabel" class="label-text">
      {{ isFavorited ? 'Favorited' : 'Add to Favorites' }}
    </span>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { useFavoriteStore } from '@/stores/favoriteStore'

const props = defineProps({
  product: {
    type: Object,
    required: true
  },
  variant: {
    type: String,
    enum: ['icon', 'button'],
    default: 'icon'
  },
  size: {
    type: String,
    enum: ['sm', 'md', 'lg'],
    default: 'md'
  },
  showLabel: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['toggle', 'added', 'removed'])

const favoriteStore = useFavoriteStore()

const isFavorited = computed(() => {
  return favoriteStore.isFavorite(props.product.id)
})

const toggle = () => {
  if (isFavorited.value) {
    favoriteStore.removeFromFavorites(props.product.id)
    emit('removed', props.product)
  } else {
    favoriteStore.addToFavorites(props.product)
    emit('added', props.product)
  }
  emit('toggle', { product: props.product, isFavorited: !isFavorited.value })
}
</script>

<style scoped>
.favorite-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  border: none;
  background: transparent;
  cursor: pointer;
  transition: all var(--transition-fast);
  font-weight: var(--font-bold);
}

/* Icon Variant */
.favorite-btn.icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  border: 2px solid var(--neutral-600);
}

.favorite-btn.icon:hover:not(:disabled) {
  border-color: var(--danger);
  background: rgba(239, 68, 68, 0.2);
}

.favorite-btn.icon.active {
  border-color: var(--danger);
  background: rgba(239, 68, 68, 0.3);
}

/* Button Variant */
.favorite-btn.button {
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--neutral-800);
  border: 2px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  color: var(--neutral-300);
  font-size: var(--text-sm);
}

.favorite-btn.button:hover:not(:disabled) {
  border-color: var(--danger);
  background: rgba(239, 68, 68, 0.1);
  color: var(--danger);
}

.favorite-btn.button.active {
  background: rgba(239, 68, 68, 0.2);
  border-color: var(--danger);
  color: var(--danger);
}

/* Sizes */
.favorite-btn.sm {
  font-size: var(--text-xs);
}

.favorite-btn.sm.icon {
  width: 32px;
  height: 32px;
}

.favorite-btn.lg {
  font-size: var(--text-base);
}

.favorite-btn.lg.icon {
  width: 48px;
  height: 48px;
}

/* Heart Icon */
.heart-icon {
  display: inline-block;
  font-size: 1.2em;
  transition: transform var(--transition-fast);
}

.favorite-btn.active .heart-icon {
  animation: heartBeat 0.3s ease-out;
}

.label-text {
  white-space: nowrap;
}

/* Disabled State */
.favorite-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Animation */
@keyframes heartBeat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(1.3);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}
</style>

<template>
  <div class="product-image-container">
    <img 
      :src="imageUrl"
      :alt="altText"
      class="product-image"
      @click="handleImageClick"
    />
    <div v-if="showOverlay" class="image-overlay">
      <button class="zoom-btn" @click="handleZoom">
        🔍 Zoom
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  src: {
    type: String,
    required: true
  },
  alt: {
    type: String,
    default: 'Product Image'
  },
  clickable: {
    type: Boolean,
    default: true
  },
  showZoom: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['image-click', 'zoom'])

const showOverlay = ref(false)

const imageUrl = computed(() => props.src)
const altText = computed(() => props.alt)

const handleImageClick = () => {
  if (props.clickable) {
    showOverlay.value = !showOverlay.value
    emit('image-click')
  }
}

const handleZoom = () => {
  emit('zoom')
}
</script>

<style scoped>
.product-image-container {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: var(--neutral-900);
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.product-image-container:hover .product-image {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(2px);
  animation: fadeIn 0.2s ease-out;
}

.zoom-btn {
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--primary-blue);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-size: var(--text-base);
}

.zoom-btn:hover {
  background: var(--primary-blue-light);
  transform: scale(1.05);
}
</style>

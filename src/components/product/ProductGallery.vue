<template>
  <div class="product-gallery">
    <!-- Main Image -->
    <div class="main-image-container">
      <ProductImage
        :src="currentImage"
        :alt="`${productName} - Image ${currentImageIndex + 1}`"
        @zoom="handleZoom"
      />
      
      <!-- Navigation Arrows -->
      <button 
        v-if="images.length > 1"
        class="nav-btn prev-btn"
        @click="previousImage"
        :disabled="currentImageIndex === 0"
      >
        ‹
      </button>
      <button 
        v-if="images.length > 1"
        class="nav-btn next-btn"
        @click="nextImage"
        :disabled="currentImageIndex === images.length - 1"
      >
        ›
      </button>

      <!-- Image Counter -->
      <div class="image-counter">
        {{ currentImageIndex + 1 }} / {{ images.length }}
      </div>
    </div>

    <!-- Thumbnails -->
    <div v-if="images.length > 1" class="thumbnails-container">
      <button
        v-for="(image, index) in images"
        :key="index"
        class="thumbnail"
        :class="{ active: index === currentImageIndex }"
        @click="selectImage(index)"
      >
        <img :src="image" :alt="`Thumbnail ${index + 1}`" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProductImage from './ProductImage.vue'

const props = defineProps({
  images: {
    type: Array,
    required: true,
    validator: (images) => images.length > 0
  },
  productName: {
    type: String,
    default: 'Product'
  }
})

const emit = defineEmits(['image-selected', 'zoom'])

const currentImageIndex = ref(0)

const currentImage = computed(() => props.images[currentImageIndex.value])

const selectImage = (index) => {
  currentImageIndex.value = index
  emit('image-selected', {
    image: props.images[index],
    index
  })
}

const nextImage = () => {
  if (currentImageIndex.value < props.images.length - 1) {
    currentImageIndex.value++
  }
}

const previousImage = () => {
  if (currentImageIndex.value > 0) {
    currentImageIndex.value--
  }
}

const handleZoom = () => {
  emit('zoom', {
    image: currentImage.value,
    index: currentImageIndex.value
  })
}
</script>

<style scoped>
.product-gallery {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

/* Main Image */
.main-image-container {
  position: relative;
  width: 100%;
}

/* Navigation Buttons */
.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(59, 130, 246, 0.8);
  color: white;
  border: none;
  font-size: var(--text-2xl);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.nav-btn:hover:not(:disabled) {
  background: var(--primary-blue);
  transform: translateY(-50%) scale(1.1);
}

.nav-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.prev-btn {
  left: var(--spacing-md);
}

.next-btn {
  right: var(--spacing-md);
}

/* Image Counter */
.image-counter {
  position: absolute;
  bottom: var(--spacing-md);
  right: var(--spacing-md);
  padding: var(--spacing-sm) var(--spacing-md);
  background: rgba(0, 0, 0, 0.7);
  color: white;
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  backdrop-filter: blur(4px);
}

/* Thumbnails Container */
.thumbnails-container {
  display: flex;
  gap: var(--spacing-md);
  overflow-x: auto;
  padding: var(--spacing-sm);
  scroll-behavior: smooth;
}

.thumbnails-container::-webkit-scrollbar {
  height: 4px;
}

.thumbnails-container::-webkit-scrollbar-track {
  background: var(--neutral-800);
  border-radius: var(--radius-md);
}

.thumbnails-container::-webkit-scrollbar-thumb {
  background: var(--neutral-600);
  border-radius: var(--radius-md);
}

.thumbnails-container::-webkit-scrollbar-thumb:hover {
  background: var(--neutral-500);
}

/* Thumbnail */
.thumbnail {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
  border: 2px solid transparent;
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-fast);
  background: var(--neutral-900);
  padding: 0;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-fast);
}

.thumbnail:hover {
  border-color: var(--neutral-600);
}

.thumbnail:hover img {
  transform: scale(1.05);
}

.thumbnail.active {
  border-color: var(--primary-blue);
  box-shadow: 0 0 10px rgba(59, 130, 246, 0.4);
}

/* Responsive */
@media (max-width: 768px) {
  .product-gallery {
    gap: var(--spacing-md);
  }

  .nav-btn {
    width: 32px;
    height: 32px;
    font-size: var(--text-lg);
  }

  .prev-btn {
    left: var(--spacing-sm);
  }

  .next-btn {
    right: var(--spacing-sm);
  }

  .image-counter {
    font-size: var(--text-xs);
    padding: var(--spacing-xs) var(--spacing-sm);
  }

  .thumbnail {
    width: 60px;
    height: 60px;
  }
}
</style>

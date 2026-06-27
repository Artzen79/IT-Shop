<template>
  <div class="product-grid">
    <div v-if="products.length === 0" class="empty-state">
      <p>ไม่พบสินค้า</p>
    </div>

    <template v-else>
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        :featured="featuredIds.includes(product.id)"
        @quick-view="handleQuickView"
      />
    </template>

    <!-- Quick View Modal -->
    <Modal 
      v-model="showModal"
      title="Quick View"
      size="lg"
    >
      <div v-if="selectedProduct" class="quick-view-content">
        <div class="quick-view-image">
          <img 
            :src="selectedProduct.images[0]"
            :alt="selectedProduct.name"
          />
        </div>
        <div class="quick-view-info">
          <h2>{{ selectedProduct.name }}</h2>
          <p class="brand">{{ getBrandName(selectedProduct.brand) }}</p>
          
          <div class="rating">
            <span v-for="i in 5" :key="i" class="star">
              ⭐
            </span>
            <span>({{ selectedProduct.rating }})</span>
          </div>

          <div class="price">
            <span v-if="selectedProduct.discount > 0" class="original">
              ฿{{ selectedProduct.price.toLocaleString() }}
            </span>
            <span class="current">
              ฿{{ getDiscountedPrice(selectedProduct) }}
            </span>
          </div>

          <p class="description">{{ selectedProduct.description }}</p>

          <div class="modal-actions">
            <router-link 
              :to="`/products/${selectedProduct.id}`"
              class="btn-link"
            >
              View Full Details →
            </router-link>
          </div>
        </div>
      </div>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProductCard from './ProductCard.vue'
import Modal from '@/components/ui/Modal.vue'
import { useProductStore } from '@/stores/productStore'
import { useProduct } from '@/composables/useProduct'

const props = defineProps({
  products: {
    type: Array,
    required: true
  },
  featuredIds: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['quick-view'])

const productStore = useProductStore()
const { getProductPrice } = useProduct()

const showModal = ref(false)
const selectedProduct = ref(null)

const handleQuickView = (product) => {
  selectedProduct.value = product
  showModal.value = true
  emit('quick-view', product)
}

const getBrandName = (brandId) => {
  return productStore.getBrandName(brandId)
}

const getDiscountedPrice = (product) => {
  return Math.round(getProductPrice(product)).toLocaleString()
}
</script>

<style scoped>
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: var(--spacing-lg);
  width: 100%;
}

.empty-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: var(--spacing-3xl);
  color: var(--neutral-400);
  font-size: var(--text-lg);
}

/* Quick View Modal Content */
.quick-view-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-xl);
  padding: var(--spacing-lg);
}

.quick-view-image {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--neutral-900);
  border-radius: var(--radius-lg);
  aspect-ratio: 1;
  overflow: hidden;
}

.quick-view-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.quick-view-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.quick-view-info h2 {
  margin: 0;
  font-size: var(--text-2xl);
  color: var(--neutral-100);
}

.brand {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--accent-cyan);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.rating {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.star {
  font-size: var(--text-base);
}

.price {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
}

.price .original {
  color: var(--neutral-500);
  text-decoration: line-through;
}

.price .current {
  color: var(--primary-blue);
}

.description {
  margin: 0;
  color: var(--neutral-300);
  line-height: var(--line-height-normal);
}

.modal-actions {
  display: flex;
  gap: var(--spacing-md);
  margin-top: auto;
  padding-top: var(--spacing-md);
}

.btn-link {
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--primary-blue);
  color: white;
  border-radius: var(--radius-lg);
  text-decoration: none;
  font-weight: var(--font-bold);
  text-align: center;
  transition: all var(--transition-fast);
  flex: 1;
}

.btn-link:hover {
  background: var(--primary-blue-light);
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
}

/* Responsive */
@media (max-width: 1024px) {
  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
}

@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: var(--spacing-md);
  }

  .quick-view-content {
    grid-template-columns: 1fr;
    gap: var(--spacing-md);
    padding: var(--spacing-md);
  }
}
</style>

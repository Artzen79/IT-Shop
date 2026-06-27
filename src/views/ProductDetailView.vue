<template>
  <MainLayout>
    <div v-if="loading" class="loading-container">
      <Loading text="Loading product details..." />
    </div>

    <div v-else-if="product" class="product-detail-page">
      <!-- Breadcrumb -->
      <nav class="breadcrumb">
        <router-link to="/">Home</router-link>
        <span>/</span>
        <router-link to="/products">Products</router-link>
        <span>/</span>
        <span>{{ product.name }}</span>
      </nav>

      <!-- Main Content -->
      <div class="detail-container">
        <!-- Left: Gallery & Images -->
        <div class="detail-gallery">
          <ProductGallery
            :images="product.images"
            :product-name="product.name"
            @image-selected="handleImageSelect"
            @zoom="handleZoom"
          />
        </div>

        <!-- Right: Product Details & Actions -->
        <div class="detail-content">
          <!-- Product Info Section -->
          <div class="info-section">
            <ProductInfo :product="product" />
          </div>

          <!-- Price Section -->
          <div class="price-section">
            <ProductPrice :product="product" :is-flash-sale="isFlashSale" />
          </div>

          <!-- Action Buttons -->
          <div class="actions-section">
            <div class="action-buttons">
              <AddToCartButton
                :product="product"
                :show-quantity="true"
                variant="primary"
                @added="handleAddedToCart"
              />
              <FavoriteButton
                :product="product"
                variant="button"
                show-label
                @added="handleAddedToFavorites"
                @removed="handleRemovedFromFavorites"
              />
            </div>
          </div>

          <!-- Share Section -->
          <div class="share-section">
            <p class="share-label">Share this product:</p>
            <div class="share-buttons">
              <button class="share-btn facebook">f</button>
              <button class="share-btn twitter">𝕏</button>
              <button class="share-btn whatsapp">💬</button>
              <button class="share-btn email">📧</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Specifications -->
      <section class="section">
        <ProductSpec :product="product" />
      </section>

      <!-- Rating & Reviews -->
      <section class="section">
        <ProductRating :product="product" />
      </section>

      <!-- Customer Reviews -->
      <section class="section">
        <ProductReview :product-id="product.id" />
      </section>

      <!-- Related Products -->
      <section class="section">
        <RelatedProducts :product-id="product.id" />
      </section>
    </div>

    <div v-else class="not-found">
      <p class="not-found-icon">🚫</p>
      <h2>Product Not Found</h2>
      <p>The product you're looking for doesn't exist.</p>
      <router-link to="/products" class="back-btn">
        ← Back to Products
      </router-link>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import ProductGallery from '@/components/product/ProductGallery.vue'
import ProductInfo from '@/components/product/ProductInfo.vue'
import ProductPrice from '@/components/product/ProductPrice.vue'
import ProductSpec from '@/components/product/ProductSpec.vue'
import ProductRating from '@/components/product/ProductRating.vue'
import ProductReview from '@/components/product/ProductReview.vue'
import RelatedProducts from '@/components/product/RelatedProducts.vue'
import AddToCartButton from '@/components/product/AddToCartButton.vue'
import FavoriteButton from '@/components/product/FavoriteButton.vue'
import Loading from '@/components/ui/Loading.vue'
import { useProduct } from '@/composables/useProduct'
import { useProductStore } from '@/stores/productStore'

const route = useRoute()
const productStore = useProductStore()
const { initialize, getProduct } = useProduct()

const loading = ref(true)
const product = ref(null)

const isFlashSale = computed(() => {
  if (!product.value) return false
  return product.value.discount >= 10
})

const handleImageSelect = (data) => {
  console.log('Image selected:', data)
}

const handleZoom = (data) => {
  console.log('Zoom:', data)
}

const handleAddedToCart = (data) => {
  console.log('Added to cart:', data)
}

const handleAddedToFavorites = (data) => {
  console.log('Added to favorites:', data)
}

const handleRemovedFromFavorites = (data) => {
  console.log('Removed from favorites:', data)
}

onMounted(async () => {
  loading.value = true
  try {
    await initialize()

    const productId = parseInt(route.params.id)
    const foundProduct = getProduct(productId)

    if (foundProduct) {
      product.value = foundProduct
    }
  } catch (error) {
    console.error('Failed to load product:', error)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.product-detail-page {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3xl);
  padding: var(--spacing-2xl) 0;
}

/* Breadcrumb */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-2xl);
  font-size: var(--text-sm);
  color: var(--neutral-400);
}

.breadcrumb a {
  color: var(--primary-blue);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.breadcrumb a:hover {
  color: var(--primary-blue-light);
}

.breadcrumb span {
  margin: 0 var(--spacing-xs);
}

/* Detail Container */
.detail-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-3xl);
  align-items: start;
}

/* Gallery */
.detail-gallery {
  animation: slideInLeft 0.5s ease-out;
}

/* Content */
.detail-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
  animation: slideInRight 0.5s ease-out;
}

.info-section,
.price-section,
.actions-section {
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
}

/* Action Buttons */
.action-buttons {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

/* Share Section */
.share-section {
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
}

.share-label {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--neutral-300);
}

.share-buttons {
  display: flex;
  gap: var(--spacing-md);
}

.share-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid var(--neutral-700);
  background: transparent;
  color: var(--neutral-400);
  cursor: pointer;
  font-weight: var(--font-bold);
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.share-btn:hover {
  background: var(--primary-blue);
  border-color: var(--primary-blue);
  color: white;
}

/* Sections */
.section {
  padding: var(--spacing-2xl);
  background: var(--neutral-800);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  animation: slideInUp 0.5s ease-out;
}

/* Loading Container */
.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 600px;
}

/* Not Found */
.not-found {
  text-align: center;
  padding: var(--spacing-3xl);
  animation: slideInUp 0.3s ease-out;
}

.not-found-icon {
  font-size: 4rem;
  margin: 0 0 var(--spacing-lg) 0;
}

.not-found h2 {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-2xl);
  color: var(--neutral-100);
}

.not-found p {
  margin: 0 0 var(--spacing-lg) 0;
  color: var(--neutral-400);
}

.back-btn {
  display: inline-block;
  padding: var(--spacing-md) var(--spacing-xl);
  background: var(--primary-blue);
  color: white;
  border-radius: var(--radius-lg);
  text-decoration: none;
  font-weight: var(--font-bold);
  transition: all var(--transition-fast);
}

.back-btn:hover {
  background: var(--primary-blue-light);
  transform: translateX(-4px);
}

/* Animations */
@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .detail-container {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
  }
}

@media (max-width: 768px) {
  .product-detail-page {
    gap: var(--spacing-xl);
    padding: var(--spacing-lg) 0;
  }

  .section {
    padding: var(--spacing-lg);
  }

  .action-buttons {
    flex-direction: column;
  }

  .share-buttons {
    flex-wrap: wrap;
  }
}
</style>

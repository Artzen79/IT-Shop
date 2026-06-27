<template>
  <MainLayout>
    <div class="favorites-page">
      <div class="page-header">
        <h1 class="page-title">My Favorites</h1>
        <p class="subtitle">Save your favorite products for later</p>
      </div>

      <!-- Filters & Sort -->
      <div class="controls-section" v-if="favorites.length > 0">
        <div class="control-group">
          <label>Sort by:</label>
          <select v-model="sortBy" class="sort-select">
            <option value="recent">Most Recent</option>
            <option value="price-asc">ราคา: ต่ำ → สูง</option>
            <option value="price-desc">ราคา: สูง → ต่ำ</option>
            <option value="rating">Highest Rating</option>
          </select>
        </div>

        <div class="control-group">
          <label>Category:</label>
          <select v-model="selectedCategory" class="filter-select">
            <option value="">All Categories</option>
            <option 
              v-for="category in categories"
              :key="category.id"
              :value="category.id"
            >
              {{ category.name }}
            </option>
          </select>
        </div>

        <button class="clear-all-btn" @click="handleClearAllFavorites">
          🗑️ Clear All Favorites
        </button>
      </div>

      <!-- Favorites Grid -->
      <div v-if="filteredFavorites.length > 0" class="favorites-grid">
        <div 
          v-for="product in filteredFavorites"
          :key="product.id"
          class="favorite-item"
        >
          <!-- Product Card Content -->
          <router-link :to="`/products/${product.id}`" class="product-link">
            <div class="product-image">
              <img :src="product.image" :alt="product.name" />
            </div>
            <div class="product-info">
              <h3 class="product-name">{{ product.name }}</h3>
              <div class="rating">
                <span 
                  v-for="i in 5"
                  :key="i"
                  class="star"
                  :class="{ filled: i <= Math.round(product.rating) }"
                >
                  ⭐
                </span>
                <span class="rating-value">({{ product.rating }})</span>
              </div>
              <p class="product-price">฿{{ product.price.toLocaleString() }}</p>
            </div>
          </router-link>

          <!-- Actions -->
          <div class="item-actions">
            <button class="add-to-cart-action" @click="handleAddToCart(product)">
              🛒 Add to Cart
            </button>
            <button 
              class="remove-action"
              @click="handleRemoveFavorite(product.id)"
              title="Remove from favorites"
            >
              ✕
            </button>
          </div>

          <!-- Added Date -->
          <p class="added-date">Added {{ formatDate(product.addedAt) }}</p>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="empty-favorites">
        <p class="empty-icon">❤️</p>
        <h2>No Favorites Yet</h2>
        <p class="empty-message">Start adding products to your favorites</p>
        <router-link to="/products" class="browse-btn">
          Browse Products →
        </router-link>
      </div>

      <!-- Clear Confirmation Modal -->
      <Modal v-model="showClearConfirm" title="Clear All Favorites?" size="sm">
        <p>Are you sure you want to remove all favorites? This action cannot be undone.</p>
        <template #footer>
          <button class="btn-cancel" @click="showClearConfirm = false">Cancel</button>
          <button class="btn-confirm" @click="confirmClearAll">Clear All</button>
        </template>
      </Modal>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import MainLayout from '@/layouts/MainLayout.vue'
import Modal from '@/components/ui/Modal.vue'
import { useFavoriteStore } from '@/stores/favoriteStore'
import { useCart } from '@/composables/useCart'
import { useProduct } from '@/composables/useProduct'
import { useProductStore } from '@/stores/productStore'

const favoriteStore = useFavoriteStore()
const productStore = useProductStore()
const { addToCart } = useCart()
const { initialize } = useProduct()

const sortBy = ref('recent')
const selectedCategory = ref('')
const showClearConfirm = ref(false)

const favorites = computed(() => favoriteStore.favorites)
const categories = computed(() => productStore.categories)

const filteredFavorites = computed(() => {
  let filtered = [...favorites.value]

  // Filter by category if selected
  if (selectedCategory.value) {
    filtered = filtered.filter(fav => {
      const product = productStore.products.find(p => p.id === fav.id)
      return product && product.category === parseInt(selectedCategory.value)
    })
  }

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy.value) {
      case 'price-asc':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'recent':
      default:
        return new Date(b.addedAt) - new Date(a.addedAt)
    }
  })

  return sorted
})

const handleRemoveFavorite = (productId) => {
  favoriteStore.removeFromFavorites(productId)
}

const handleAddToCart = (product) => {
  addToCart(product, 1)
  console.log('Added to cart:', product.name)
}

const handleClearAllFavorites = () => {
  showClearConfirm.value = true
}

const confirmClearAll = () => {
  favoriteStore.clearFavorites()
  showClearConfirm.value = false
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

onMounted(async () => {
  try {
    await initialize()
  } catch (error) {
    console.error('Failed to initialize:', error)
  }
})
</script>

<style scoped>
.favorites-page {
  padding: var(--spacing-2xl) 0;
  min-height: calc(100vh - 200px);
}

/* Page Header */
.page-header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
}

.page-title {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.subtitle {
  margin: 0;
  font-size: var(--text-lg);
  color: var(--neutral-400);
}

/* Controls Section */
.controls-section {
  display: flex;
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-2xl);
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border-radius: var(--radius-lg);
  border: 1px solid var(--neutral-700);
  flex-wrap: wrap;
  align-items: flex-end;
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.control-group label {
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--neutral-300);
}

.sort-select,
.filter-select {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--neutral-900);
  color: var(--neutral-100);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  cursor: pointer;
}

.sort-select:focus,
.filter-select:focus {
  outline: none;
  border-color: var(--primary-blue);
}

.clear-all-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  background: rgba(239, 68, 68, 0.2);
  color: var(--danger);
  border: 1px solid var(--danger);
  border-radius: var(--radius-md);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
  margin-left: auto;
}

.clear-all-btn:hover {
  background: rgba(239, 68, 68, 0.3);
}

/* Favorites Grid */
.favorites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: var(--spacing-lg);
  animation: slideInUp 0.3s ease-out;
}

.favorite-item {
  display: flex;
  flex-direction: column;
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.favorite-item:hover {
  border-color: var(--primary-blue);
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.1);
  transform: translateY(-4px);
}

.product-link {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
  flex: 1;
  margin-bottom: var(--spacing-md);
}

.product-image {
  width: 100%;
  aspect-ratio: 1;
  background: var(--neutral-900);
  border-radius: var(--radius-md);
  overflow: hidden;
  margin-bottom: var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-fast);
}

.product-link:hover .product-image img {
  transform: scale(1.1);
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.product-name {
  margin: 0;
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-link:hover .product-name {
  color: var(--primary-blue);
}

.rating {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.star {
  font-size: 0.75rem;
  opacity: 0.3;
}

.star.filled {
  opacity: 1;
}

.rating-value {
  font-size: var(--text-xs);
  color: var(--neutral-500);
}

.product-price {
  margin: 0;
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  color: var(--primary-blue);
}

/* Actions */
.item-actions {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
}

.add-to-cart-action {
  flex: 1;
  padding: var(--spacing-sm);
  background: var(--primary-blue);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.add-to-cart-action:hover {
  background: var(--primary-blue-light);
}

.remove-action {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid var(--neutral-700);
  background: transparent;
  color: var(--neutral-400);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-bold);
}

.remove-action:hover {
  border-color: var(--danger);
  background: rgba(239, 68, 68, 0.1);
  color: var(--danger);
}

/* Added Date */
.added-date {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--neutral-500);
  text-align: center;
}

/* Empty State */
.empty-favorites {
  text-align: center;
  padding: var(--spacing-3xl);
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
  border: 2px dashed var(--neutral-700);
  border-radius: var(--radius-xl);
  animation: slideInUp 0.3s ease-out;
}

.empty-icon {
  font-size: 4rem;
  margin: 0 0 var(--spacing-lg) 0;
}

.empty-favorites h2 {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-2xl);
  color: var(--neutral-100);
}

.empty-message {
  margin: 0 0 var(--spacing-lg) 0;
  color: var(--neutral-400);
}

.browse-btn {
  display: inline-block;
  padding: var(--spacing-md) var(--spacing-xl);
  background: var(--primary-blue);
  color: white;
  border-radius: var(--radius-lg);
  text-decoration: none;
  font-weight: var(--font-bold);
  transition: all var(--transition-fast);
}

.browse-btn:hover {
  background: var(--primary-blue-light);
  transform: translateY(-2px);
}

/* Modal Buttons */
.btn-cancel,
.btn-confirm {
  padding: var(--spacing-sm) var(--spacing-lg);
  border: none;
  border-radius: var(--radius-md);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.btn-cancel {
  background: var(--neutral-700);
  color: var(--neutral-300);
}

.btn-cancel:hover {
  background: var(--neutral-600);
}

.btn-confirm {
  background: var(--danger);
  color: white;
}

.btn-confirm:hover {
  background: rgba(239, 68, 68, 0.9);
}

/* Animations */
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
  .favorites-grid {
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  }
}

@media (max-width: 768px) {
  .favorites-page {
    padding: var(--spacing-lg) 0;
  }

  .page-title {
    font-size: var(--text-2xl);
  }

  .controls-section {
    flex-direction: column;
    align-items: stretch;
  }

  .clear-all-btn {
    margin-left: 0;
  }

  .favorites-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: var(--spacing-md);
  }
}
</style>

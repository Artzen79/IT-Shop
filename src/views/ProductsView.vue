<template>
  <MainLayout>
    <div class="products-page">
      <!-- Page Header -->
      <div class="page-header">
        <h1>Our Products</h1>
        <p class="subtitle">Discover our wide range of IT products</p>
      </div>

      <div class="products-container">
        <!-- Sidebar Filters -->
        <aside class="filters-sidebar">
          <!-- Search -->
          <div class="filter-section">
            <h3 class="filter-title">Search</h3>
            <SearchBar
              v-model="searchQuery"
              @search="handleSearch"
              placeholder="Search products..."
            />
          </div>

          <!-- Categories -->
          <div class="filter-section">
            <h3 class="filter-title">Categories</h3>
            <div class="filter-options">
              <label 
                v-for="category in categories"
                :key="category.id"
                class="filter-option"
              >
                <input
                  type="checkbox"
                  :value="category.id"
                  v-model="selectedCategories"
                />
                <span>{{ category.name }}</span>
              </label>
            </div>
          </div>

          <!-- Brands -->
          <div class="filter-section">
            <h3 class="filter-title">Brands</h3>
            <div class="filter-options">
              <label 
                v-for="brand in brands"
                :key="brand.id"
                class="filter-option"
              >
                <input
                  type="checkbox"
                  :value="brand.id"
                  v-model="selectedBrands"
                />
                <span>{{ brand.name }}</span>
              </label>
            </div>
          </div>

          <!-- Price Range -->
          <div class="filter-section">
            <h3 class="filter-title">Price Range</h3>
            <input 
              v-model.number="priceRange.min"
              type="range"
              min="0"
              max="100000"
              class="price-slider"
            />
            <input 
              v-model.number="priceRange.max"
              type="range"
              min="0"
              max="100000"
              class="price-slider"
            />
            <div class="price-display">
              ฿{{ priceRange.min.toLocaleString() }} - ฿{{ priceRange.max.toLocaleString() }}
            </div>
          </div>

          <!-- Sort -->
          <div class="filter-section">
            <h3 class="filter-title">Sort By</h3>
            <select v-model="sortBy" class="sort-select">
              <option value="newest">Newest</option>
              <option value="popular">Most Popular</option>
              <option value="price-asc">ราคา: ต่ำ → สูง</option>
              <option value="price-desc">ราคา: สูง → ต่ำ</option>
              <option value="rating">Highest Rating</option>
            </select>
          </div>

          <!-- Reset Button -->
          <button class="reset-filters-btn" @click="resetFilters">
            🔄 Reset Filters
          </button>
        </aside>

        <!-- Products Section -->
        <main class="products-main">
          <!-- Results Info -->
          <div class="results-header">
            <p class="results-count">
              Showing {{ filteredProducts.length }} {{ filteredProducts.length === 1 ? 'product' : 'products' }}
            </p>
          </div>

          <!-- Loading State -->
          <div v-if="loading" class="loading-state">
            <Loading text="Loading products..." />
          </div>

          <!-- Products Grid -->
          <ProductGrid
            v-else
            :products="paginatedProducts"
            :featured-ids="[]"
          />

          <!-- No Results -->
          <div v-if="!loading && filteredProducts.length === 0" class="no-results">
            <p class="no-results-icon">🔍</p>
            <h3>No Products Found</h3>
            <p>Try adjusting your filters or search terms</p>
            <button class="reset-btn" @click="resetFilters">
              Clear Filters
            </button>
          </div>

          <!-- Pagination -->
          <div v-if="!loading && filteredProducts.length > 0" class="pagination-wrapper">
            <Pagination
              v-model="currentPage"
              :total-pages="totalPages"
              :show-info="true"
            />
          </div>
        </main>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import MainLayout from '@/layouts/MainLayout.vue'
import ProductGrid from '@/components/product/ProductGrid.vue'
import SearchBar from '@/components/ui/SearchBar.vue'
import Pagination from '@/components/ui/Pagination.vue'
import Loading from '@/components/ui/Loading.vue'
import { useProduct } from '@/composables/useProduct'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()
const {
  initialize,
  getProduct,
  searchProducts,
  filterByCategory,
  filterByBrand,
  filterByPrice,
  sortProducts
} = useProduct()

const loading = ref(true)
const searchQuery = ref('')
const selectedCategories = ref([])
const selectedBrands = ref([])
const sortBy = ref('newest')
const currentPage = ref(1)
const itemsPerPage = 12

const priceRange = ref({ min: 0, max: 100000 })

const categories = computed(() => productStore.categories)
const brands = computed(() => productStore.brands)

const filteredProducts = computed(() => {
  let products = productStore.products

  // Search
  if (searchQuery.value) {
    products = products.filter(p =>
      p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  // Categories
  if (selectedCategories.value.length > 0) {
    products = products.filter(p =>
      selectedCategories.value.includes(p.category)
    )
  }

  // Brands
  if (selectedBrands.value.length > 0) {
    products = products.filter(p =>
      selectedBrands.value.includes(p.brand)
    )
  }

  // Price Range
  products = products.filter(
    p => p.price >= priceRange.value.min && p.price <= priceRange.value.max
  )

  // Sort
  const sorted = [...products]
  switch (sortBy.value) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating)
      break
    case 'popular':
      sorted.sort((a, b) => b.stock - a.stock)
      break
    case 'newest':
    default:
      sorted.sort((a, b) => b.id - a.id)
  }

  return sorted
})

const totalPages = computed(() =>
  Math.ceil(filteredProducts.value.length / itemsPerPage)
)

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredProducts.value.slice(start, end)
})

const handleSearch = (query) => {
  searchQuery.value = query
  currentPage.value = 1
}

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategories.value = []
  selectedBrands.value = []
  priceRange.value = { min: 0, max: 100000 }
  sortBy.value = 'newest'
  currentPage.value = 1
}

onMounted(async () => {
  loading.value = true
  try {
    await initialize()
  } catch (error) {
    console.error('Failed to load products:', error)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.products-page {
  padding: var(--spacing-2xl) 0;
}

/* Page Header */
.page-header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
}

.page-header h1 {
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

/* Container */
.products-container {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: var(--spacing-2xl);
}

/* Filters Sidebar */
.filters-sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.filter-section {
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-lg);
}

.filter-title {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  color: var(--neutral-100);
}

.filter-options {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.filter-option {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  cursor: pointer;
  font-size: var(--text-sm);
  color: var(--neutral-300);
  user-select: none;
}

.filter-option input {
  cursor: pointer;
  accent-color: var(--primary-blue);
}

.filter-option:hover {
  color: var(--primary-blue);
}

/* Price Slider */
.price-slider {
  width: 100%;
  margin-bottom: var(--spacing-sm);
  accent-color: var(--primary-blue);
  cursor: pointer;
}

.price-display {
  text-align: center;
  font-size: var(--text-sm);
  color: var(--primary-blue);
  font-weight: var(--font-bold);
}

/* Sort Select */
.sort-select {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--neutral-900);
  color: var(--neutral-100);
  border: 1px solid var(--neutral-700);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  cursor: pointer;
}

.sort-select:focus {
  outline: none;
  border-color: var(--primary-blue);
}

/* Reset Button */
.reset-filters-btn {
  padding: var(--spacing-md);
  background: var(--neutral-700);
  color: var(--neutral-300);
  border: none;
  border-radius: var(--radius-md);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.reset-filters-btn:hover {
  background: var(--primary-blue);
  color: white;
}

/* Products Main */
.products-main {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

/* Results Header */
.results-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-lg);
  background: var(--neutral-800);
  border-radius: var(--radius-lg);
  border: 1px solid var(--neutral-700);
}

.results-count {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--neutral-300);
}

/* Loading State */
.loading-state {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

/* No Results */
.no-results {
  text-align: center;
  padding: var(--spacing-3xl);
  background: var(--neutral-800);
  border: 2px dashed var(--neutral-700);
  border-radius: var(--radius-xl);
  animation: slideInUp 0.3s ease-out;
}

.no-results-icon {
  margin: 0 0 var(--spacing-lg) 0;
  font-size: 3rem;
}

.no-results h3 {
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-2xl);
  color: var(--neutral-100);
}

.no-results p {
  margin: 0 0 var(--spacing-lg) 0;
  color: var(--neutral-400);
}

.reset-btn {
  padding: var(--spacing-md) var(--spacing-xl);
  background: var(--primary-blue);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-weight: var(--font-bold);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.reset-btn:hover {
  background: var(--primary-blue-light);
}

/* Pagination */
.pagination-wrapper {
  display: flex;
  justify-content: center;
  padding: var(--spacing-2xl) 0;
}

/* Responsive */
@media (max-width: 1024px) {
  .products-container {
    grid-template-columns: 200px 1fr;
    gap: var(--spacing-lg);
  }
}

@media (max-width: 768px) {
  .products-container {
    grid-template-columns: 1fr;
  }

  .filters-sidebar {
    display: none;
  }

  .page-header h1 {
    font-size: var(--text-3xl);
  }
}
</style>

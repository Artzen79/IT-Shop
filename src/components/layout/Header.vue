<template>
  <header class="layout-header">
    <div class="header-container">
      <!-- Left side: Hamburger (Mobile) & Logo -->
      <div class="header-left">
        <button 
          class="menu-toggle-btn" 
          @click="$emit('toggle-menu')" 
          aria-label="Toggle Navigation Menu"
        >
          ☰
        </button>
        <router-link to="/" class="logo">
          🎮 IT SHOP
        </router-link>
      </div>

      <!-- Center / Right side: Search & Icon links -->
      <div class="header-actions">
        <div class="search-wrapper">
          <SearchBar
            v-model="searchQuery"
            @search="handleSearch"
            placeholder="Search processors, GPUs, gear..."
          />
        </div>
        <div class="header-icons">
          <!-- Favorite Link -->
          <router-link to="/favorites" class="icon-btn fav-badge" title="Favorites">
            ❤️
            <span v-if="favoriteCount > 0" class="badge-count">{{ favoriteCount }}</span>
          </router-link>

          <!-- Cart Link -->
          <router-link to="/cart" class="icon-btn cart-badge" title="Shopping Cart">
            🛒
            <span v-if="cartCount > 0" class="badge-count">{{ cartCount }}</span>
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'
import { useFavoriteStore } from '@/stores/favoriteStore'
import SearchBar from '@/components/ui/SearchBar.vue'

defineEmits(['toggle-menu'])

const router = useRouter()
const searchQuery = ref('')

const cartStore = useCartStore()
const favoriteStore = useFavoriteStore()

// Read counts dynamically from Pinia stores
const cartCount = ref(0)
const favoriteCount = ref(0)

onMounted(() => {
  // Ensure stores are initialized
  cartStore.initializeCart()
  favoriteStore.initializeFavorites()
})

// Listen and react to store changes
import { storeToRefs } from 'pinia'
const { itemCount } = storeToRefs(cartStore)
const { favoriteCount: favCount } = storeToRefs(favoriteStore)

// Map to refs for reactivity
import { watchEffect } from 'vue'
watchEffect(() => {
  cartCount.value = itemCount.value
  favoriteCount.value = favCount.value
})

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({
      name: 'products',
      query: { search: searchQuery.value }
    })
  }
}
</script>

<style scoped>
.layout-header {
  background: var(--primary-darker);
  border-bottom: 1px solid var(--neutral-700);
  padding: var(--spacing-lg) 0;
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  box-shadow: var(--shadow-md);
}

.header-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-xl);
  box-sizing: border-box;
}

.header-left {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.menu-toggle-btn {
  display: none;
  font-size: 1.5rem;
  background: none;
  border: none;
  color: var(--neutral-200);
  cursor: pointer;
  padding: var(--spacing-xs);
  transition: color var(--transition-fast);
}

.menu-toggle-btn:hover {
  color: var(--primary-blue-light);
}

.logo {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--primary-blue-light);
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
  transition: all var(--transition-fast);
  text-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
}

.logo:hover {
  color: var(--accent-cyan);
  text-shadow: 0 0 15px rgba(6, 182, 212, 0.6);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  flex: 1;
  justify-content: flex-end;
}

.search-wrapper {
  max-width: 400px;
  width: 100%;
}

.header-icons {
  display: flex;
  gap: var(--spacing-lg);
}

.icon-btn {
  font-size: 1.5rem;
  cursor: pointer;
  transition: all var(--transition-fast);
  position: relative;
  display: flex;
  align-items: center;
  text-decoration: none;
}

.icon-btn:hover {
  transform: scale(1.1) translateY(-2px);
}

.badge-count {
  position: absolute;
  top: -8px;
  right: -8px;
  background: linear-gradient(135deg, var(--danger, #ef4444) 0%, #b91c1c 100%);
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  box-shadow: 0 0 8px rgba(239, 68, 68, 0.4);
}

/* Responsive */
@media (max-width: 768px) {
  .menu-toggle-btn {
    display: block;
  }

  .header-container {
    flex-wrap: wrap;
    gap: var(--spacing-md);
  }

  .header-actions {
    width: 100%;
    order: 3;
    justify-content: space-between;
    gap: var(--spacing-md);
  }

  .search-wrapper {
    max-width: none;
    flex: 1;
  }
}
</style>

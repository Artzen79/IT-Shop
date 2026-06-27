<template>
  <aside class="layout-sidebar" :class="{ open: isOpen }">
    <!-- User Quick Profile -->
    <div class="user-panel">
      <div class="avatar">👤</div>
      <div class="user-info">
        <p class="welcome-text">Welcome, Guest</p>
        <span class="status-indicator online">Online</span>
      </div>
    </div>

    <!-- Navigation List -->
    <div class="sidebar-menu">
      <div class="menu-group">
        <h4 class="menu-title">Main Navigation</h4>
        <ul>
          <li>
            <router-link to="/" class="menu-item" @click="closeSidebar">
              <span class="menu-icon">🏠</span> Home
            </router-link>
          </li>
          <li>
            <router-link to="/products" class="menu-item" @click="closeSidebar">
              <span class="menu-icon">🖥️</span> Products
            </router-link>
          </li>
          <li>
            <router-link to="/cart" class="menu-item" @click="closeSidebar">
              <span class="menu-icon">🛒</span> Cart 
              <span v-if="cartCount > 0" class="menu-badge cart">{{ cartCount }}</span>
            </router-link>
          </li>
          <li>
            <router-link to="/favorites" class="menu-item" @click="closeSidebar">
              <span class="menu-icon">❤️</span> Favorites
              <span v-if="favoriteCount > 0" class="menu-badge fav">{{ favoriteCount }}</span>
            </router-link>
          </li>
        </ul>
      </div>

      <div class="menu-group">
        <h4 class="menu-title">Quick Categories</h4>
        <ul>
          <li v-for="category in categories.slice(0, 5)" :key="category.id">
            <router-link 
              :to="`/products?category=${category.id}`" 
              class="menu-item"
              @click="closeSidebar"
            >
              <span class="menu-icon">{{ category.icon || '📦' }}</span>
              {{ category.name }}
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useProductStore } from '@/stores/productStore'
import { useCartStore } from '@/stores/cartStore'
import { useFavoriteStore } from '@/stores/favoriteStore'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const productStore = useProductStore()
const cartStore = useCartStore()
const favoriteStore = useFavoriteStore()

const categories = computed(() => productStore.categories)
const cartCount = computed(() => cartStore.itemCount)
const favoriteCount = computed(() => favoriteStore.favoriteCount)

const closeSidebar = () => {
  emit('close')
}
</script>

<style scoped>
.layout-sidebar {
  width: 280px;
  background: var(--primary-darker);
  border-right: 1px solid rgba(59, 130, 246, 0.2);
  height: calc(100vh - 73px - 44px); /* Fills main content height */
  position: sticky;
  top: 117px; /* Below Navbar */
  display: flex;
  flex-direction: column;
  padding: var(--spacing-xl);
  overflow-y: auto;
  transition: transform var(--transition-normal);
  z-index: calc(var(--z-sticky) - 2);
}

/* User Panel */
.user-panel {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding-bottom: var(--spacing-xl);
  border-bottom: 1px solid var(--neutral-700);
  margin-bottom: var(--spacing-xl);
}

.avatar {
  width: 50px;
  height: 50px;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid var(--primary-blue);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  box-shadow: 0 0 10px rgba(59, 130, 246, 0.2);
}

.welcome-text {
  font-weight: var(--font-bold);
  color: white;
  margin: 0;
}

.status-indicator {
  font-size: var(--text-xs);
  display: flex;
  align-items: center;
  gap: 4px;
}

.status-indicator::before {
  content: '';
  display: inline-block;
  width: 8px;
  height: 8px;
  background: var(--success, #10b981);
  border-radius: 50%;
  box-shadow: 0 0 8px var(--success, #10b981);
}

/* Menu Group */
.menu-group {
  margin-bottom: var(--spacing-xl);
}

.menu-title {
  font-size: var(--text-xs);
  text-transform: uppercase;
  color: var(--neutral-500);
  letter-spacing: 1px;
  margin: 0 0 var(--spacing-md) 0;
  font-weight: var(--font-bold);
}

.menu-group ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.menu-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-sm) var(--spacing-md);
  color: var(--neutral-350, #cbd5e1);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
  font-weight: var(--font-medium);
}

.menu-item:hover,
.menu-item.router-link-active {
  background: rgba(59, 130, 246, 0.1);
  color: var(--primary-blue-light);
  transform: translateX(3px);
}

.menu-item.router-link-active {
  border-left: 3px solid var(--primary-blue);
}

.menu-icon {
  font-size: 1.2rem;
}

/* Badges */
.menu-badge {
  margin-left: auto;
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  padding: 2px 8px;
  border-radius: 20px;
  color: white;
}

.menu-badge.cart {
  background: var(--primary-blue);
  box-shadow: 0 0 5px rgba(59, 130, 246, 0.5);
}

.menu-badge.fav {
  background: var(--danger, #ef4444);
  box-shadow: 0 0 5px rgba(239, 68, 68, 0.5);
}

/* Hide by default, or only display when active */
@media (max-width: 1024px) {
  .layout-sidebar {
    position: fixed;
    top: 73px;
    left: 0;
    height: calc(100vh - 73px);
    transform: translateX(-100%);
    box-shadow: 5px 0 15px rgba(0, 0, 0, 0.5);
    z-index: var(--z-modal);
  }

  .layout-sidebar.open {
    transform: translateX(0);
  }
}
</style>

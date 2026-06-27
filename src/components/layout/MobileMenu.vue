<template>
  <div class="mobile-menu-wrapper" :class="{ active: isOpen }">
    <!-- Backdrop Overlay -->
    <div class="mobile-menu-overlay" @click="closeMenu"></div>

    <!-- Drawer Content -->
    <div class="mobile-menu-drawer">
      <!-- Drawer Header -->
      <div class="drawer-header">
        <span class="drawer-logo">🎮 IT SHOP</span>
        <button class="close-btn" @click="closeMenu" aria-label="Close menu">
          ✕
        </button>
      </div>

      <!-- Drawer Body -->
      <div class="drawer-body">
        <!-- Search Bar for Mobile -->
        <div class="drawer-search">
          <SearchBar
            v-model="searchQuery"
            @search="handleSearch"
            placeholder="Search products..."
          />
        </div>

        <!-- Main Links -->
        <nav class="drawer-nav">
          <router-link to="/" class="drawer-link" @click="closeMenu">
            <span class="link-icon">🏠</span> Home
          </router-link>
          <router-link to="/products" class="drawer-link" @click="closeMenu">
            <span class="link-icon">🖥️</span> Products
          </router-link>
          <router-link to="/about" class="drawer-link" @click="closeMenu">
            <span class="link-icon">ℹ️</span> About Us
          </router-link>
          <router-link to="/contact" class="drawer-link" @click="closeMenu">
            <span class="link-icon">📞</span> Contact Us
          </router-link>
        </nav>

        <hr class="drawer-divider" />

        <!-- User Shortcuts (Favorites, Cart) -->
        <div class="drawer-shortcuts">
          <router-link to="/favorites" class="shortcut-item" @click="closeMenu">
            <span class="shortcut-icon">❤️</span>
            <span class="shortcut-label">Favorites</span>
            <span v-if="favoriteCount > 0" class="shortcut-badge fav">
              {{ favoriteCount }}
            </span>
          </router-link>
          <router-link to="/cart" class="shortcut-item" @click="closeMenu">
            <span class="shortcut-icon">🛒</span>
            <span class="shortcut-label">Cart</span>
            <span v-if="cartCount > 0" class="shortcut-badge cart">
              {{ cartCount }}
            </span>
          </router-link>
        </div>

        <hr class="drawer-divider" />

        <!-- Social Media links -->
        <div class="drawer-socials">
          <p class="socials-title">Follow Us</p>
          <div class="social-icons">
            <a href="#" class="social-icon">🔵</a>
            <a href="#" class="social-icon">🟢</a>
            <a href="#" class="social-icon">🟣</a>
            <a href="#" class="social-icon">🔴</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'
import { useFavoriteStore } from '@/stores/favoriteStore'
import SearchBar from '@/components/ui/SearchBar.vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const router = useRouter()
const searchQuery = ref('')

const cartStore = useCartStore()
const favoriteStore = useFavoriteStore()

const cartCount = computed(() => cartStore.itemCount)
const favoriteCount = computed(() => favoriteStore.favoriteCount)

const closeMenu = () => {
  emit('close')
}

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    closeMenu()
    router.push({
      name: 'products',
      query: { search: searchQuery.value }
    })
  }
}
</script>

<style scoped>
.mobile-menu-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: var(--z-modal);
  pointer-events: none;
  visibility: hidden;
  transition: visibility var(--transition-normal);
}

.mobile-menu-wrapper.active {
  pointer-events: auto;
  visibility: visible;
}

/* Backdrop Overlay */
.mobile-menu-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(8, 10, 20, 0.7);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  opacity: 0;
  transition: opacity var(--transition-normal);
}

.mobile-menu-wrapper.active .mobile-menu-overlay {
  opacity: 1;
}

/* Drawer Container */
.mobile-menu-drawer {
  position: absolute;
  top: 0;
  left: 0;
  width: 300px;
  max-width: 85%;
  height: 100%;
  background: var(--primary-darker);
  border-right: 1px solid rgba(59, 130, 246, 0.2);
  display: flex;
  flex-direction: column;
  box-shadow: 10px 0 30px rgba(0, 0, 0, 0.5);
  transform: translateX(-100%);
  transition: transform var(--transition-normal) ease-in-out;
}

.mobile-menu-wrapper.active .mobile-menu-drawer {
  transform: translateX(0);
}

/* Header */
.drawer-header {
  padding: var(--spacing-lg) var(--spacing-xl);
  border-bottom: 1px solid var(--neutral-700);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.drawer-logo {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  color: var(--primary-blue-light);
  text-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
}

.close-btn {
  background: none;
  border: none;
  color: var(--neutral-400);
  font-size: 1.25rem;
  cursor: pointer;
  padding: var(--spacing-xs);
  transition: color var(--transition-fast);
}

.close-btn:hover {
  color: var(--primary-blue-light);
}

/* Body */
.drawer-body {
  flex: 1;
  padding: var(--spacing-xl);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.drawer-search {
  margin-bottom: var(--spacing-sm);
}

/* Navigation Links */
.drawer-nav {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.drawer-link {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-md);
  color: var(--neutral-200);
  text-decoration: none;
  font-weight: var(--font-medium);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.drawer-link:hover,
.drawer-link.router-link-active {
  background: rgba(59, 130, 246, 0.1);
  color: var(--primary-blue-light);
  transform: translateX(5px);
}

.drawer-link.router-link-active {
  border-left: 3px solid var(--primary-blue);
  font-weight: var(--font-bold);
}

.link-icon {
  font-size: 1.25rem;
}

.drawer-divider {
  border: 0;
  height: 1px;
  background: var(--neutral-700);
  margin: var(--spacing-sm) 0;
}

/* Shortcuts */
.drawer-shortcuts {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.shortcut-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-md);
  color: var(--neutral-200);
  text-decoration: none;
  font-weight: var(--font-medium);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.shortcut-item:hover {
  background: rgba(59, 130, 246, 0.05);
  color: var(--primary-blue-light);
}

.shortcut-icon {
  font-size: 1.25rem;
}

.shortcut-badge {
  margin-left: auto;
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  color: white;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.shortcut-badge.cart {
  background: var(--primary-blue);
  box-shadow: 0 0 5px rgba(59, 130, 246, 0.5);
}

.shortcut-badge.fav {
  background: var(--danger);
  box-shadow: 0 0 5px rgba(239, 68, 68, 0.5);
}

/* Socials */
.drawer-socials {
  margin-top: auto;
  padding-top: var(--spacing-lg);
}

.socials-title {
  font-size: var(--text-xs);
  text-transform: uppercase;
  color: var(--neutral-500);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-sm);
  letter-spacing: 1px;
}

.social-icons {
  display: flex;
  gap: var(--spacing-md);
}

.social-icon {
  font-size: 1.5rem;
  text-decoration: none;
  transition: transform var(--transition-fast);
}

.social-icon:hover {
  transform: scale(1.1);
}
</style>

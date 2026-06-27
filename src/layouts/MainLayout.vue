<template>
  <div class="main-layout">
    <!-- Header -->
    <header class="layout-header">
      <div class="header-container">
        <div class="logo">
          🎮 IT SHOP
        </div>
        <div class="header-actions">
          <SearchBar
            v-model="searchQuery"
            @search="handleSearch"
          />
          <div class="header-icons">
            <router-link to="/cart" class="icon-btn cart-badge">
              🛒
              <span v-if="cartCount > 0" class="badge-count">{{ cartCount }}</span>
            </router-link>
            <router-link to="/favorites" class="icon-btn fav-badge">
              ❤️
              <span v-if="favoriteCount > 0" class="badge-count">{{ favoriteCount }}</span>
            </router-link>
          </div>
        </div>
      </div>
    </header>

    <!-- Navigation -->
    <nav class="layout-nav">
      <div class="nav-container">
        <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">
          Home
        </router-link>
        <router-link to="/products" class="nav-link" :class="{ active: $route.path.startsWith('/products') }">
          Products
        </router-link>
        <router-link to="/about" class="nav-link">
          About
        </router-link>
        <router-link to="/contact" class="nav-link">
          Contact
        </router-link>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="layout-main">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="layout-footer">
      <div class="footer-container">
        <div class="footer-section">
          <h3>About Us</h3>
          <p>Your trusted source for premium IT equipment and gaming gear.</p>
        </div>
        <div class="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><router-link to="/about">About</router-link></li>
            <li><router-link to="/contact">Contact</router-link></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h3>Follow Us</h3>
          <div class="social-links">
            <a href="#">Facebook</a>
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2024 IT SHOP. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCart } from '@/composables/useCart'
import { useFavorite } from '@/composables/useFavorite'
import SearchBar from '@/components/ui/SearchBar.vue'

const router = useRouter()
const searchQuery = ref('')
const { itemCount: cartCount } = useCart()
const { favoriteCount } = useFavorite()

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
.main-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--primary-dark);
}

/* Header */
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
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-xl);
}

.logo {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--primary-blue-light);
  white-space: nowrap;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.logo:hover {
  color: var(--accent-cyan);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  flex: 1;
  justify-content: flex-end;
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
}

.icon-btn:hover {
  transform: scale(1.1);
}

.badge-count {
  position: absolute;
  top: -8px;
  right: -8px;
  background: var(--danger);
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
}

/* Navigation */
.layout-nav {
  background: rgba(59, 130, 246, 0.05);
  border-bottom: 1px solid var(--neutral-700);
  position: sticky;
  top: 60px;
  z-index: var(--z-sticky) - 1;
}

.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
  display: flex;
  gap: var(--spacing-lg);
}

.nav-link {
  padding: var(--spacing-md) 0;
  color: var(--neutral-300);
  text-decoration: none;
  font-weight: var(--font-medium);
  transition: all var(--transition-fast);
  border-bottom: 2px solid transparent;
}

.nav-link:hover,
.nav-link.active {
  color: var(--primary-blue-light);
  border-bottom-color: var(--primary-blue);
}

/* Main Content */
.layout-main {
  flex: 1;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: var(--spacing-3xl) var(--spacing-lg);
}

/* Footer */
.layout-footer {
  background: var(--primary-darker);
  border-top: 1px solid var(--neutral-700);
  margin-top: var(--spacing-3xl);
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: var(--spacing-3xl) var(--spacing-lg);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-2xl);
}

.footer-section h3 {
  color: var(--primary-blue-light);
  margin: 0 0 var(--spacing-md) 0;
  font-size: var(--text-lg);
}

.footer-section p {
  color: var(--neutral-400);
  line-height: var(--line-height-relaxed);
}

.footer-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-section li {
  margin-bottom: var(--spacing-md);
}

.footer-section a {
  color: var(--neutral-400);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.footer-section a:hover {
  color: var(--primary-blue-light);
}

.social-links {
  display: flex;
  gap: var(--spacing-md);
}

.footer-bottom {
  text-align: center;
  padding: var(--spacing-lg);
  border-top: 1px solid var(--neutral-700);
  color: var(--neutral-500);
  font-size: var(--text-sm);
}

/* Responsive */
@media (max-width: 768px) {
  .header-container {
    flex-direction: column;
    gap: var(--spacing-md);
  }

  .header-actions {
    width: 100%;
    flex-direction: column;
  }

  .layout-nav {
    top: auto;
  }

  .nav-container {
    flex-wrap: wrap;
  }

  .layout-main {
    padding: var(--spacing-2xl) var(--spacing-md);
  }

  .footer-container {
    grid-template-columns: 1fr;
    padding: var(--spacing-2xl) var(--spacing-lg);
  }
}
</style>

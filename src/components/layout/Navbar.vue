<template>
  <nav class="layout-nav">
    <div class="nav-container">
      <div class="nav-links">
        <router-link 
          to="/" 
          class="nav-link" 
          :class="{ active: $route.path === '/' }"
        >
          <span class="nav-icon">🏠</span> Home
        </router-link>
        <router-link 
          to="/products" 
          class="nav-link" 
          :class="{ active: $route.path.startsWith('/products') || $route.path.startsWith('/product/') }"
        >
          <span class="nav-icon">🖥️</span> Products
        </router-link>
        <router-link 
          to="/about" 
          class="nav-link" 
          :class="{ active: $route.path === '/about' }"
        >
          <span class="nav-icon">ℹ️</span> About
        </router-link>
        <router-link 
          to="/contact" 
          class="nav-link" 
          :class="{ active: $route.path === '/contact' }"
        >
          <span class="nav-icon">📞</span> Contact
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
// Composition API used, no state needed for basic navigation
</script>

<style scoped>
.layout-nav {
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(59, 130, 246, 0.2);
  position: sticky;
  top: 73px; /* Sits right below the Header */
  z-index: calc(var(--z-sticky) - 1);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.nav-container {
  width: 100%;
  max-width: 1920px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
  display: flex;
  align-items: center;
  box-sizing: border-box;
}

.nav-links {
  display: flex;
  gap: var(--spacing-xl);
}

.nav-link {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-md) var(--spacing-sm);
  color: var(--neutral-300);
  text-decoration: none;
  font-weight: var(--font-medium);
  transition: all var(--transition-fast);
  border-bottom: 2px solid transparent;
  position: relative;
}

.nav-icon {
  font-size: var(--text-base);
  transition: transform var(--transition-fast);
}

.nav-link:hover .nav-icon {
  transform: translateY(-2px) scale(1.1);
}

.nav-link:hover,
.nav-link.active {
  color: var(--primary-blue-light);
}

.nav-link.active {
  border-bottom-color: var(--primary-blue);
  font-weight: var(--font-semibold);
  text-shadow: 0 0 8px rgba(59, 130, 246, 0.5);
}

/* Hover glow line effect */
.nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent-cyan), transparent);
  transform: scaleX(0);
  transition: transform var(--transition-fast);
}

.nav-link:hover::after {
  transform: scaleX(1);
}

/* Hide on mobile, as we'll use MobileMenu */
@media (max-width: 768px) {
  .layout-nav {
    display: none;
  }
}
</style>

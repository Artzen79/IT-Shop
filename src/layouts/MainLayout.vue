<template>
  <div class="main-layout">
    <!-- Modular Header Component -->
    <Header @toggle-menu="toggleMobileMenu" />

    <!-- Modular Navbar Component -->
    <Navbar />

    <!-- Modular Mobile Menu Drawer Component -->
    <MobileMenu 
      :is-open="isMobileMenuOpen" 
      @close="closeMobileMenu" 
    />

    <!-- Main Content Slot -->
    <main class="layout-main">
      <slot />
    </main>

    <!-- Modular Footer Component -->
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Header from '@/components/layout/Header.vue'
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
import MobileMenu from '@/components/layout/MobileMenu.vue'

// Mobile menu open/close state management
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}
</script>

<style scoped>
.main-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--primary-dark);
}

.layout-main {
  flex: 1;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: var(--spacing-3xl) var(--spacing-lg);
  box-sizing: border-box;
}

/* Responsive spacing */
@media (max-width: 768px) {
  .layout-main {
    padding: var(--spacing-2xl) var(--spacing-md);
  }
}
</style>


<template>
  <MainLayout>
    <!-- Hero Banner -->
    <HeroBanner />

    <!-- Category Grid -->
    <section class="section">
      <CategoryGrid />
    </section>

    <!-- Featured Products -->
    <section class="section">
      <FeaturedProducts />
    </section>

    <!-- Flash Sale -->
    <section class="section">
      <FlashSale />
    </section>

    <!-- Best Sellers -->
    <section class="section">
      <BestSeller />
    </section>

    <!-- New Arrivals -->
    <section class="section">
      <NewArrival />
    </section>

    <!-- Brand Slider -->
    <section class="section">
      <BrandSlider />
    </section>

    <!-- Promotions -->
    <section class="section">
      <PromotionBanner />
    </section>
  </MainLayout>
</template>

<script setup>
import { onMounted } from 'vue'
import MainLayout from '@/layouts/MainLayout.vue'
import HeroBanner from '@/components/home/HeroBanner.vue'
import CategoryGrid from '@/components/home/CategoryGrid.vue'
import FeaturedProducts from '@/components/home/FeaturedProducts.vue'
import FlashSale from '@/components/home/FlashSale.vue'
import BestSeller from '@/components/home/BestSeller.vue'
import NewArrival from '@/components/home/NewArrival.vue'
import BrandSlider from '@/components/home/BrandSlider.vue'
import PromotionBanner from '@/components/home/PromotionBanner.vue'
import { useProduct } from '@/composables/useProduct'

const { initialize } = useProduct()

onMounted(() => {
  // Initialize product store with data from JSON files
  initialize()
})
</script>

<style scoped>
.section {
  margin: var(--spacing-3xl) 0;
  animation: slideInUp 0.6s ease-out;
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

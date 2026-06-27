<template>
  <div class="empty-layout">
    <main class="empty-main">
      <slot />
    </main>
  </div>
</template>

<script setup>
</script>

<style scoped>
.empty-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--primary-dark);
}

.empty-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-lg);
}
</style>

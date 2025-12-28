<template>
  <div class="layout-default">
    <Header />
    <main class="main-content">
      <slot />  
    </main>
    <Footer />
  </div>
</template>

<script setup>
</script>

<style scoped>
.layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1 0 auto;
}
</style>
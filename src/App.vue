<template>
  <div class="app">
    <NavBar />
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
</script>

<style scoped>
.app {
  min-height: 100vh;
  background: #0f172a;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}
</style>

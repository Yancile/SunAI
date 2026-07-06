<template>
  <div class="app">
    <NavBar @collapse-change="handleCollapseChange" />
    <main class="main-content" :class="{ 'nav-collapsed': isNavCollapsed }">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'

const isNavCollapsed = ref(false)

const handleCollapseChange = (collapsed) => {
  isNavCollapsed.value = collapsed
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  background: url('/backgroud.jpeg') no-repeat center center fixed;
  background-size: cover;
  display: flex;
  flex-direction: row;
}

.main-content {
  flex: 1;
  margin-left: 240px;
  transition: margin-left 0.3s ease;
}

.main-content.nav-collapsed {
  margin-left: 60px;
}
</style>

<style>
body,
html {
  margin: 0;
  padding: 0;
  background: url('/backgroud.jpeg') no-repeat center center fixed;
  background-size: cover;
}
</style>
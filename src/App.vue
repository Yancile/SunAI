<template>
  <div class="app" :style="{ backgroundImage: `url(${chatStore.backgroundImage})` }">
    <NavBar @collapse-change="handleCollapseChange" />
    <main class="main-content" :class="{ 'nav-collapsed': isNavCollapsed }">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'
import { chatStore } from './stores/chatStore'

const isNavCollapsed = ref(false)

const handleCollapseChange = (collapsed) => {
  isNavCollapsed.value = collapsed
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center center;
  background-attachment: fixed;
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
}
</style>
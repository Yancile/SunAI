<template>
  <nav class="navbar">
    <div class="navbar-left">
      <div class="logo">
        <span class="sun-icon">☀️</span>
        <span class="logo-text">智能学习助手</span>
      </div>
    </div>
    <div class="navbar-center">
      <router-link v-for="item in navItems" :key="item.name" :to="item.path"
        :class="['nav-item', { active: $route.name === item.name }]">
        <span class="nav-icon">{{ item.icon }}</span>
        <span class="nav-text">{{ item.label }}</span>
        <span v-if="$route.name === item.name" class="nav-underline"></span>
      </router-link>
    </div>
    <div class="navbar-right">
      <div class="weather-widget" :class="weatherStatus">
        <span class="weather-icon">{{ weatherIcon }}</span>
        <span class="weather-text">{{ weatherText }}</span>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, watch } from 'vue'
import { chatStore } from '../stores/chatStore'

const weatherStatus = ref('sunny')
const weatherIcon = ref('☀️')
const weatherText = ref('准备就绪')

const navItems = [
  { name: 'workspace', path: '/', label: '工作台', icon: '🏠' },
  { name: 'manual', path: '/manual', label: '使用手册', icon: '📖' },
  { name: 'settings', path: '/settings', label: '设置', icon: '⚙️' },
  { name: 'profile', path: '/profile', label: '个人中心', icon: '👤' }
]

watch(() => chatStore.isTyping, (typing) => {
  if (typing) {
    weatherStatus.value = 'thinking'
    weatherIcon.value = '⛅'
    weatherText.value = '思考中...'
  }
})

watch(() => chatStore.modelStatus, (status) => {
  const values = Object.values(status)
  if (values.includes('加载中')) {
    weatherStatus.value = 'analyzing'
    weatherIcon.value = '🌤️'
    weatherText.value = '分析中...'
  } else if (values.every(v => v === '已加载')) {
    setTimeout(() => {
      weatherStatus.value = 'completed'
      weatherIcon.value = '🌈'
      weatherText.value = '准备就绪'
      setTimeout(() => {
        weatherStatus.value = 'sunny'
        weatherIcon.value = '☀️'
      }, 3000)
    }, 500)
  }
}, { deep: true })
</script>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 70px;
  background: linear-gradient(135deg, #4A90E2 0%, #E8F4FD 100%);
  box-shadow: 0 2px 15px rgba(74, 144, 226, 0.2);
  position: relative;
  overflow: hidden;
}

.navbar::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 200px;
  height: 200px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  filter: blur(30px);
}

.navbar-left .logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sun-icon {
  font-size: 28px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {

  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }

  50% {
    transform: translateY(-3px) rotate(5deg);
  }
}

.logo-text {
  font-size: 20px;
  font-weight: bold;
  color: #fff;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.navbar-center {
  display: flex;
  gap: 8px;
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  border-radius: 25px;
  color: #fff;
  text-decoration: none;
  transition: all 0.3s;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.15);
}

.nav-item:hover::after {
  content: '';
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 3px;
  background: #F5A623;
  border-radius: 2px;
  animation: underline-appear 0.3s ease;
}

@keyframes underline-appear {
  0% {
    width: 0;
  }

  100% {
    width: 30px;
  }
}

.nav-item.active {
  background: rgba(255, 255, 255, 0.25);
}

.nav-underline {
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 3px;
  background: #F5A623;
  border-radius: 2px;
}

.nav-icon {
  font-size: 16px;
}

.nav-text {
  font-size: 14px;
  font-weight: 500;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.weather-widget {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 20px;
  backdrop-filter: blur(10px);
  transition: all 0.3s;
}

.weather-widget.thinking {
  background: rgba(255, 255, 255, 0.3);
}

.weather-widget.thinking .weather-icon {
  animation: cloud-float 2s ease-in-out infinite;
}

@keyframes cloud-float {

  0%,
  100% {
    transform: translateX(0);
  }

  50% {
    transform: translateX(5px);
  }
}

.weather-widget.analyzing {
  background: rgba(245, 166, 35, 0.2);
}

.weather-widget.analyzing .weather-icon {
  animation: sun-flash 1s ease-in-out infinite;
}

@keyframes sun-flash {

  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }

  50% {
    opacity: 0.7;
    transform: scale(1.1);
  }
}

.weather-widget.completed {
  background: linear-gradient(90deg, #FF6B6B, #FECA57, #48DBFB, #FF9FF3);
  animation: rainbow-shine 1s ease-in-out;
}

@keyframes rainbow-shine {
  0% {
    opacity: 0.5;
    transform: scale(0.9);
  }

  50% {
    opacity: 1;
    transform: scale(1.05);
  }

  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.weather-icon {
  font-size: 20px;
}

.weather-text {
  font-size: 13px;
  color: #fff;
  font-weight: 500;
}
</style>

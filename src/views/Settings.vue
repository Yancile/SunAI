<template>
  <div class="settings-page">
    <div class="settings-container">
      <div class="page-header">
        <span class="header-icon">⚙️</span>
        <h1>设置</h1>
      </div>

      <div class="settings-section">
        <h2>主题设置</h2>
        <div class="section-content">
          <div class="background-picker">
            <span class="picker-label">选择背景图片</span>
            <div class="background-options">
              <button v-for="bg in backgroundImages" :key="bg.value" class="background-option"
                :class="{ active: chatStore.backgroundImage === bg.value }"
                :style="{ backgroundImage: `url(${bg.value})` }" @click="changeBackground(bg.value)" :title="bg.label">
                <span class="bg-label">{{ bg.label }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <h2>关于</h2>
        <div class="section-content">
          <div class="about-info">
            <p><strong>版本：</strong>1.0.0</p>
            <p><strong>技术栈：</strong>Vue 3 + Vite + TensorFlow.js</p>
            <p><strong>模型：</strong>智普 AI、MobileNet、COCO-SSD</p>
            <p><strong>2026 智能学习助手：</strong>仅供学习交流使用</p>
            <p><strong>作者：</strong>Yancy</p>
            <p><strong>邮箱：</strong>sunbrust751@outlook.com</p>
          </div>
          <div class="about-decoration">
            <span class="sun-icon">☀️</span>
            <span class="cloud-icon">☁️</span>
            <span class="rainbow-icon">🌈</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { setBackgroundImage, chatStore } from '../stores/chatStore'

const backgroundImages = [
  { value: '/bg5.jpg', label: '默认' },
  { value: '/bg1.png', label: '背景1' },
  { value: '/bg2.jpg', label: '背景2' },
  { value: '/bg3.jpg', label: '背景3' },
  { value: '/bg4.jpg', label: '背景4' },
  { value: '/backgroud.jpeg', label: '背景5' },
  { value: '/bg6.jpg', label: '背景6' },
  { value: '/bg7.jpg', label: '背景7' },
  { value: '/bg8.jpg', label: '背景8' },
  { value: '/bg9.jpg', label: '背景9' },
  { value: '/purple.webp', label: '紫色梦幻' },
  { value: '/mountain.webp', label: '山脉风光' }
]

function changeBackground(imagePath) {
  setBackgroundImage(imagePath)
}
</script>

<style scoped>
.settings-page {
  min-height: 100vh;
  padding: 24px;
}

.settings-container {
  max-width: 70%;
  margin: 0 auto;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 32px;
}

.header-icon {
  font-size: 32px;
}

.settings-container h1 {
  font-size: 28px;
  color: #333333;
  margin: 0;
}

.settings-section {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.08);
}

.settings-section h2 {
  font-size: 18px;
  color: #333333;
  margin: 0 0 20px 0;
  padding-bottom: 12px;
  border-bottom: 2px solid #E8F4FD;
}

.picker-label {
  display: block;
  color: #666666;
  font-size: 14px;
  margin-bottom: 12px;
}

.background-options {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.background-option {
  aspect-ratio: 1;
  border-radius: 12px;
  border: 3px solid transparent;
  cursor: pointer;
  transition: all 0.3s;
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
}

.background-option:hover {
  transform: scale(1.05);
  border-color: rgba(74, 144, 226, 0.5);
}

.background-option.active {
  border-color: #4A90E2;
  box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.2);
}

.bg-label {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 4px 8px;
  background: rgba(0, 0, 0, 0.6);
  color: #FFFFFF;
  font-size: 11px;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.about-info p {
  color: #666666;
  margin: 6px 0;
  font-size: 14px;
}

.about-info strong {
  color: #333333;
}

.about-decoration {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
}

.sun-icon,
.cloud-icon,
.rainbow-icon {
  font-size: 28px;
}

.sun-icon {
  animation: sun-wiggle 3s ease-in-out infinite;
}

.cloud-icon {
  animation: cloud-float 4s ease-in-out infinite;
}

.rainbow-icon {
  animation: rainbow-shine 2s ease-in-out infinite;
}

@keyframes cloud-float {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-5px);
  }
}

@keyframes sun-wiggle {

  0%,
  100% {
    transform: rotate(0deg);
  }

  50% {
    transform: rotate(15deg);
  }
}

@keyframes rainbow-shine {

  0%,
  100% {
    opacity: 0.7;
  }

  50% {
    opacity: 1;
  }
}
</style>
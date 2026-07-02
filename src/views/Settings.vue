<template>
  <div class="settings-page">
    <div class="settings-container">
      <div class="page-header">
        <span class="header-icon">⚙️</span>
        <h1>设置</h1>
        <span class="header-decoration">☁️</span>
      </div>

      <div class="settings-section">
        <h2>主题设置</h2>
        <div class="section-content">
          <div class="color-picker">
            <span class="picker-label">强调色</span>
            <div class="color-options">
              <button v-for="color in themeColors" :key="color.value" class="color-option"
                :class="{ active: currentColor === color.value }" :style="{ backgroundColor: color.value }"
                @click="changeTheme(color.value)"></button>
            </div>
          </div>
          <div class="color-preview">
            <div class="preview-box" :style="{ borderColor: currentColor }">
              <div class="preview-btn" :style="{ backgroundColor: currentColor }"></div>
              <div class="preview-text" :style="{ color: currentColor }">预览</div>
            </div>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <h2>API 配置</h2>
        <div class="section-content">
          <div class="config-item">
            <label>DeepSeek API Key</label>
            <input type="password" :value="apiKey" @input="updateApiKey" placeholder="输入您的 API Key" />
            <p class="config-hint">获取地址：https://platform.deepseek.com/</p>
          </div>
          <div class="config-item">
            <label>API URL</label>
            <input type="text" :value="apiUrl" @input="updateApiUrl" placeholder="API 接口地址" />
          </div>
        </div>
      </div>

      <div class="settings-section">
        <h2>模型管理</h2>
        <div class="section-content">
          <div class="model-list">
            <div class="model-item">
              <span class="model-icon">📝</span>
              <div class="model-info">
                <span class="model-name">文本模型 (DeepSeek)</span>
                <span class="model-status loaded">已加载</span>
              </div>
            </div>
            <div class="model-item">
              <span class="model-icon">🖼️</span>
              <div class="model-info">
                <span class="model-name">图片模型 (MobileNet)</span>
                <span class="model-status loaded">已加载</span>
              </div>
            </div>
            <div class="model-item">
              <span class="model-icon">🎬</span>
              <div class="model-info">
                <span class="model-name">视频模型 (COCO-SSD)</span>
                <span class="model-status loaded">已加载</span>
              </div>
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
            <p><strong>模型：</strong>DeepSeek、MobileNet、COCO-SSD</p>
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
import { ref } from 'vue'
import { setThemeColor } from '../stores/chatStore'

const themeColors = [
  { value: '#4A90E2', label: '晴空蓝' },
  { value: '#F5A623', label: '阳光黄' },
  { value: '#7ED321', label: '青草绿' },
  { value: '#FF6B9D', label: '樱花粉' },
  { value: '#C084FC', label: '薰衣草紫' },
  { value: '#4FD1C5', label: '薄荷绿' }
]

const currentColor = ref('#4A90E2')
const apiKey = ref('')
const apiUrl = ref('https://api.deepseek.com/v1/chat/completions')

function changeTheme(color) {
  currentColor.value = color
  setThemeColor(color)
  document.documentElement.style.setProperty('--theme-color', color)
}

function updateApiKey(event) {
  apiKey.value = event.target.value
}

function updateApiUrl(event) {
  apiUrl.value = event.target.value
}
</script>

<style scoped>
.settings-page {
  min-height: calc(100vh - 70px);
  background: linear-gradient(180deg, #E8F4FD 0%, #F5F9FF 100%);
  padding: 24px;
}

.settings-container {
  max-width: 600px;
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

.header-decoration {
  font-size: 28px;
  animation: cloud-float 4s ease-in-out infinite;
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

.color-picker {
  margin-bottom: 20px;
}

.picker-label {
  display: block;
  color: #666666;
  font-size: 14px;
  margin-bottom: 12px;
}

.color-options {
  display: flex;
  gap: 12px;
}

.color-option {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 3px solid transparent;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.color-option:hover {
  transform: scale(1.1);
}

.color-option.active {
  border-color: #4A90E2;
  box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.2);
}

.color-preview {
  display: flex;
  justify-content: center;
}

.preview-box {
  width: 150px;
  height: 150px;
  border-radius: 16px;
  border: 2px solid;
  background: #F5F9FF;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.preview-btn {
  width: 60px;
  height: 30px;
  border-radius: 8px;
}

.preview-text {
  font-size: 18px;
  font-weight: bold;
}

.config-item {
  margin-bottom: 16px;
}

.config-item label {
  display: block;
  color: #333333;
  font-size: 14px;
  margin-bottom: 8px;
}

.config-item input {
  width: 100%;
  padding: 12px 14px;
  background: #E8F4FD;
  border: 2px solid #D4E4F7;
  border-radius: 10px;
  color: #333333;
  font-size: 14px;
  outline: none;
  transition: all 0.3s;
}

.config-item input:focus {
  border-color: #4A90E2;
  background: #FFFFFF;
}

.config-item input::placeholder {
  color: #999999;
}

.config-hint {
  margin: 4px 0 0 0;
  font-size: 12px;
  color: #666666;
}

.model-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.model-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: #F5F9FF;
  border-radius: 12px;
  border-left: 4px solid #4A90E2;
}

.model-icon {
  font-size: 24px;
}

.model-info {
  flex: 1;
}

.model-name {
  display: block;
  color: #333333;
  font-size: 14px;
}

.model-status {
  display: block;
  font-size: 12px;
  margin-top: 2px;
}

.model-status.loaded {
  color: #7ED321;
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

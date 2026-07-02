<template>
  <div class="status-bar">
    <div class="status-left">
      <div class="model-status">
        <span class="status-item">
          <span class="status-dot" :class="getStatusClass('text')"></span>
          <span>文本模型: {{ modelStatus.text }}</span>
        </span>
        <span class="status-item">
          <span class="status-dot" :class="getStatusClass('image')"></span>
          <span>图片模型: {{ modelStatus.image }}</span>
        </span>
        <span class="status-item">
          <span class="status-dot" :class="getStatusClass('video')"></span>
          <span>视频模型: {{ modelStatus.video }}</span>
        </span>
      </div>
    </div>
    <div class="status-right">
      <span class="sun-icon">☀️</span>
      <span>识别物体数: <strong>{{ detectionCount }}</strong></span>
    </div>
  </div>
</template>

<script setup>
import { chatStore } from '../stores/chatStore'

const modelStatus = chatStore.modelStatus
const detectionCount = chatStore.detectionCount

function getStatusClass(type) {
  const status = modelStatus[type]
  if (status === '已加载') return 'loaded'
  if (status === '加载中') return 'loading'
  return 'unloaded'
}
</script>

<style scoped>
.status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 24px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(74, 144, 226, 0.1);
  font-size: 12px;
  color: #666666;
}

.status-left {
  display: flex;
  gap: 20px;
}

.model-status {
  display: flex;
  gap: 16px;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.status-dot.loaded {
  background: #7ED321;
  box-shadow: 0 0 6px rgba(126, 211, 33, 0.5);
}

.status-dot.loading {
  background: #F5A623;
  animation: pulse 1s infinite;
  box-shadow: 0 0 6px rgba(245, 166, 35, 0.5);
}

.status-dot.unloaded {
  background: #CCCCCC;
}

@keyframes pulse {

  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }

  50% {
    opacity: 0.6;
    transform: scale(1.2);
  }
}

.status-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

.sun-icon {
  font-size: 14px;
  animation: sun-wiggle 3s ease-in-out infinite;
}

@keyframes sun-wiggle {

  0%,
  100% {
    transform: rotate(0deg);
  }

  50% {
    transform: rotate(10deg);
  }
}

.status-right strong {
  color: #4A90E2;
  font-weight: 600;
}
</style>

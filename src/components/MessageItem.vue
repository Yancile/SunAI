<template>
  <div :class="['message-item', { 'is-user': message.role === 'user', 'animate-in': message.animate }]">
    <div class="message-avatar">
      {{ message.role === 'user' ? '👤' : '🤖' }}
    </div>
    <div class="message-content">
      <div v-if="message.type === 'text'" :class="['text-message', { 'user-bubble': message.role === 'user' }]"
        v-html="renderedContent"></div>
      <div v-else-if="message.type === 'image'" class="image-message">
        <div class="image-container">
          <img :src="message.imageUrl" alt="上传的图片" />
          <canvas v-if="message.detections?.length" :ref="canvasRef" class="detection-canvas"></canvas>
        </div>
        <div v-if="message.predictions?.length" class="knowledge-card">
          <div class="card-ribbon"></div>
          <h4>🔍 识别结果</h4>
          <div class="tags-container">
            <div v-for="(pred, idx) in message.predictions" :key="idx" class="tag-item"
              :style="{ backgroundColor: getTagColor(idx) }">
              <span class="tag-icon">🏷️</span>
              <span class="tag-name">{{ pred.className }}</span>
              <span class="tag-score">{{ (pred.probability * 100).toFixed(1) }}%</span>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="message.type === 'video'" class="video-message">
        <div class="video-container">
          <video :src="message.videoUrl" controls class="video-player"></video>
          <canvas v-if="message.detections?.length" :ref="canvasRef" class="detection-canvas"></canvas>
        </div>
        <div v-if="message.detections?.length" class="knowledge-card">
          <div class="card-ribbon"></div>
          <h4>🎬 检测到的物体</h4>
          <div class="tags-container">
            <div v-for="(det, idx) in message.detections" :key="idx" class="tag-item"
              :style="{ backgroundColor: getTagColor(idx) }">
              <span class="tag-dot" :style="{ backgroundColor: getColor(idx) }"></span>
              <span class="tag-name">{{ det.class }}</span>
              <span class="tag-score">{{ (det.score * 100).toFixed(1) }}%</span>
            </div>
          </div>
          <button v-if="!message.reportGenerated" class="report-btn" @click="$emit('generateReport', message)">
            📝 生成学习报告
          </button>
        </div>
      </div>
      <div v-else-if="message.type === 'camera'" class="camera-message">
        <div class="camera-container">
          <video ref="videoRef" autoplay playsinline muted class="camera-video"></video>
          <canvas ref="canvasRef" class="detection-canvas"></canvas>
        </div>
        <div v-if="message.detections?.length" class="knowledge-card">
          <div class="card-ribbon"></div>
          <h4>📹 实时检测</h4>
          <div class="tags-container">
            <div v-for="(det, idx) in message.detections" :key="idx" class="tag-item"
              :style="{ backgroundColor: getTagColor(idx) }">
              <span class="tag-dot" :style="{ backgroundColor: getColor(idx) }"></span>
              <span class="tag-name">{{ det.class }}</span>
              <span class="tag-score">{{ (det.score * 100).toFixed(1) }}%</span>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="message.type === 'report'" class="report-message">
        <div class="knowledge-card">
          <div class="card-ribbon"></div>
          <div class="report-header">
            <span class="report-icon">📋</span>
            <span class="report-title">学习报告</span>
          </div>
          <div class="report-content" v-html="renderedContent"></div>
        </div>
      </div>
      <div v-if="message.isTyping" class="typing-indicator">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    </div>
  </div>
</template>

<script setup>import { ref, watch, nextTick } from 'vue';
import { renderMarkdown } from '../utils/markdownRenderer';
import { drawDetections, drawImageToCanvas } from '../utils/drawUtils';
const props = defineProps({
  message: {
    type: Object,
    required: true
  }
});
defineEmits(['generateReport']);
const canvasRef = ref(null);
const videoRef = ref(null);
const COLORS = ['#F5A623', '#4A90E2', '#7ED321', '#FF6B9D', '#C084FC', '#4FD1C5'];
const TAG_COLORS = ['#FFE4E1', '#E6E6FA', '#E0FFE0', '#FFF3E0', '#E3F2FD', '#FCE4EC'];
const renderedContent = props.message.content ? renderMarkdown(props.message.content) : '';
function getColor(idx) {
  return COLORS[idx % COLORS.length];
}
function getTagColor(idx) {
  return TAG_COLORS[idx % TAG_COLORS.length];
}
watch(() => props.message.detections, async (detections) => {
  if (!detections || !detections.length || !canvasRef.value)
    return;
  await nextTick();
  const canvas = canvasRef.value;
  const ctx = canvas.getContext('2d');
  const imageContainer = canvas.parentElement;
  canvas.width = imageContainer.clientWidth;
  canvas.height = imageContainer.clientHeight;
  drawDetections(ctx, detections);
}, { deep: true });
watch(() => props.message.imageUrl, async (url) => {
  if (!url || !canvasRef.value)
    return;
  await nextTick();
  const canvas = canvasRef.value;
  const ctx = canvas.getContext('2d');
  const img = new Image();
  img.onload = () => {
    const imageContainer = canvas.parentElement;
    canvas.width = imageContainer.clientWidth;
    canvas.height = imageContainer.clientHeight;
    drawImageToCanvas(ctx, img, canvas.width, canvas.height);
  };
  img.src = url;
});
</script>

<style scoped>
.message-item {
  display: flex;
  gap: 12px;
  padding: 16px;
}

.message-item.animate-in {
  animation: message-appear 0.4s ease-out;
}

.message-item.animate-in.is-user {
  animation: message-fly-in-right 0.4s ease-out;
}

@keyframes message-appear {
  0% {
    opacity: 0;
    transform: scale(0.8) translateY(10px);
  }

  50% {
    opacity: 0.8;
    transform: scale(1.02) translateY(-2px);
  }

  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes message-fly-in-right {
  0% {
    opacity: 0;
    transform: translateX(50px) translateY(10px);
  }

  100% {
    opacity: 1;
    transform: translateX(0) translateY(0);
  }
}

.message-item.is-user {
  flex-direction: row-reverse;
}

.message-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.message-item:not(.is-user) .message-avatar {
  background: #4A90E2;
}

.message-item.is-user .message-avatar {
  background: #F5A623;
}

.message-content {
  max-width: 70%;
}

.text-message {
  padding: 12px 20px;
  font-size: 14px;
  line-height: 1.6;
  word-break: break-word;
  position: relative;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.message-item:not(.is-user) .text-message {
  background: #FFFFFF;
  color: #333333;
  border-radius: 20px 20px 20px 6px;
  animation: cloud-form 0.5s ease-out;
}

@keyframes cloud-form {
  0% {
    opacity: 0;
    transform: scale(0.3);
    border-radius: 50%;
  }

  60% {
    opacity: 0.8;
    transform: scale(1.05);
  }

  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.message-item.is-user .text-message {
  background: #4A90E2;
  color: #FFFFFF;
  border-radius: 20px 20px 6px 20px;
}

.message-item.is-user .text-message::after {
  content: '';
  position: absolute;
  right: -8px;
  bottom: 8px;
  width: 12px;
  height: 12px;
  background: #4A90E2;
  clip-path: polygon(0 0, 100% 0, 100% 100%);
}

.text-message :deep(pre) {
  background: #F5F9FF;
  padding: 12px;
  border-radius: 8px;
  overflow-x: auto;
  border: 1px solid #E8F4FD;
}

.text-message :deep(code) {
  background: #E8F4FD;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 13px;
  color: #4A90E2;
}

.text-message :deep(pre code) {
  background: none;
  padding: 0;
  color: #333333;
}

.text-message :deep(a) {
  color: #4A90E2;
}

.text-message :deep(ul),
.text-message :deep(ol) {
  padding-left: 20px;
}

.image-message,
.video-message,
.camera-message {
  border-radius: 16px;
  overflow: hidden;
}

.image-container,
.video-container,
.camera-container {
  position: relative;
  max-width: 400px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.image-container img {
  width: 100%;
  height: auto;
  display: block;
}

.video-player {
  width: 100%;
  max-width: 400px;
  display: block;
}

.camera-video {
  width: 100%;
  max-width: 400px;
  display: block;
}

.detection-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.knowledge-card {
  background: #FFFFFF;
  border-radius: 16px;
  margin-top: 12px;
  padding: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  position: relative;
  overflow: hidden;
}

.card-ribbon {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: #F5A623;
}

.knowledge-card h4 {
  margin: 0 0 12px 0;
  font-size: 15px;
  color: #333333;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 13px;
}

.tag-icon {
  font-size: 12px;
}

.tag-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.tag-name {
  color: #333333;
  font-weight: 500;
}

.tag-score {
  color: #666666;
  font-size: 12px;
}

.report-btn {
  margin-top: 12px;
  padding: 10px 20px;
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
  color: #fff;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(74, 144, 226, 0.3);
}

.report-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.4);
}

.report-message {
  width: 100%;
}

.report-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 2px solid #E8F4FD;
  margin-bottom: 12px;
}

.report-icon {
  font-size: 20px;
}

.report-title {
  font-size: 16px;
  font-weight: bold;
  color: #333333;
}

.report-content {
  font-size: 14px;
  line-height: 1.6;
  color: #333333;
}

.typing-indicator {
  display: flex;
  gap: 6px;
  padding: 16px 20px;
  background: #FFFFFF;
  border-radius: 20px 20px 20px 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.typing-dot {
  width: 10px;
  height: 10px;
  background: #4A90E2;
  border-radius: 50%;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-dot:nth-child(1) {
  animation-delay: 0s;
}

.typing-dot:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typing {

  0%,
  80%,
  100% {
    transform: scale(0);
    opacity: 0.5;
  }

  40% {
    transform: scale(1);
    opacity: 1;
  }
}
</style>

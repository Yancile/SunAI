<template>
  <div :class="['message-item', { 'is-user': message.role === 'user', 'animate-in': message.animate }]">
    <div class="message-avatar">
      <img v-if="message.role !== 'user'" src="/sun.jpg" alt="Sunny" class="avatar-img" />
      <img v-else src="/user_img.jpg" alt="用户" class="avatar-img" />
    </div>
    <div class="message-content">
      <div v-if="message.type === 'text'" :class="['text-message', { 'user-bubble': message.role === 'user' }]"
        v-html="renderedContent"></div>
      <div v-else-if="message.type === 'image'" class="image-message">
        <div class="image-container">
          <img :src="message.imageUrl" alt="上传的图片" />
          <canvas v-if="message.detections?.length" ref="imageCanvasRef" class="detection-canvas"></canvas>
        </div>
        <div v-if="message.predictions?.length" class="knowledge-card">
          <div class="card-ribbon"></div>
          <h4>🔍 识别结果</h4>
          <p class="recognition-desc">我觉得这可能是：</p>
          <div class="tags-container">
            <div v-for="(pred, idx) in message.predictions" :key="idx" class="tag-item"
              :style="{ backgroundColor: getTagColor(idx) }">
              <span class="tag-icon">{{ getClassificationIcon(pred.className) }}</span>
              <span class="tag-name">{{ pred.chineseName || translateClassName(pred.className) }}</span>
              <span class="tag-score">置信度 {{ (pred.probability * 100).toFixed(1) }}%</span>
            </div>
          </div>
          <div class="recognition-tips">
            💡 提示：置信度越高，识别结果越准确
          </div>
        </div>
      </div>
      <div v-else-if="message.type === 'video'" class="video-message">
        <div class="video-controls">
          <button @click="toggleVideoPlay">
            {{ isVideoPlaying ? '⏸️ 暂停' : '▶️ 播放' }}
          </button>
        </div>
        <div class="canvas-container">
          <video ref="videoVideoRef" :src="message.videoUrl" muted playsinline
            style="display: none; width: 400px; height: 300px;" @loadeddata="onVideoLoaded" @timeupdate="onVideoFrame"
            @ended="onVideoEnded"></video>
          <canvas ref="videoCanvasRef" width="400" height="300" class="video-canvas"
            style="border:1px solid #eee; background:#f9f9f9;"></canvas>
        </div>
        <div v-if="message.objectCounter && Object.keys(message.objectCounter).length > 0" class="knowledge-card">
          <div class="card-ribbon"></div>
          <h4>🎬 检测到的物体</h4>
          <div class="tags-container">
            <div v-for="(det, idx) in message.detections" :key="idx" class="tag-item"
              :style="{ backgroundColor: getTagColor(idx) }">
              <span class="tag-dot" :style="{ backgroundColor: getColor(idx) }"></span>
              <span class="tag-name">{{ translateClassName(det.class) }}</span>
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
          <video ref="cameraVideoRef" autoplay playsinline muted class="camera-video"></video>
          <canvas ref="cameraCanvasRef" class="detection-canvas"></canvas>
        </div>
        <div v-if="message.detections?.length" class="knowledge-card">
          <div class="card-ribbon"></div>
          <h4>📹 实时检测</h4>
          <div class="tags-container">
            <div v-for="(det, idx) in message.detections" :key="idx" class="tag-item"
              :style="{ backgroundColor: getTagColor(idx) }">
              <span class="tag-dot" :style="{ backgroundColor: getColor(idx) }"></span>
              <span class="tag-name">{{ translateClassName(det.class) }}</span>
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
      <div v-if="message.role === 'assistant' && !message.isTyping" class="suggestion-section">
        <span class="suggestion-label">💡 猜你想问：</span>
        <div class="suggestion-tags">
          <button v-for="tag in suggestionTags" :key="tag.label" class="suggestion-tag"
            @click="$emit('suggestion', tag)">
            <span class="tag-icon">{{ tag.icon }}</span>
            <span class="tag-text">{{ tag.label }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>import { ref, watch, nextTick, onUnmounted } from 'vue';
import { renderMarkdown } from '../utils/markdownRenderer';
import { drawDetections, drawImageToCanvas } from '../utils/drawUtils';
import { translateClassName } from '../utils/translateUtils';
import { detectObjects, loadModel as loadVideoModel } from '../models/videoModel';
const props = defineProps({
  message: {
    type: Object,
    required: true
  }
});
defineEmits(['generateReport', 'suggestion']);
const imageCanvasRef = ref(null);
const videoCanvasRef = ref(null);
const cameraCanvasRef = ref(null);
const videoVideoRef = ref(null);
const cameraVideoRef = ref(null);
let isVideoModelLoaded = false;
const isVideoPlaying = ref(false);
const COLORS = ['#F5A623', '#4A90E2', '#7ED321', '#FF6B9D', '#C084FC', '#4FD1C5'];
const TAG_COLORS = ['#FFE4E1', '#E6E6FA', '#E0FFE0', '#FFF3E0', '#E3F2FD', '#FCE4EC'];
const objectCounter = ref(props.message.objectCounter || {});



function getClassificationIcon(className) {
  const lowerName = className.toLowerCase();
  if (lowerName.includes('person')) return '👤';
  if (lowerName.includes('cat') || lowerName.includes('dog') || lowerName.includes('bird')) return '🐾';
  if (lowerName.includes('car') || lowerName.includes('bus') || lowerName.includes('bicycle')) return '🚗';
  if (lowerName.includes('tree') || lowerName.includes('flower') || lowerName.includes('plant')) return '🌿';
  if (lowerName.includes('mountain') || lowerName.includes('lake') || lowerName.includes('sea')) return '🏞️';
  if (lowerName.includes('house') || lowerName.includes('building')) return '🏠';
  if (lowerName.includes('book') || lowerName.includes('computer') || lowerName.includes('phone')) return '📱';
  if (lowerName.includes('food') || lowerName.includes('fruit') || lowerName.includes('cake')) return '🍎';
  if (lowerName.includes('sun') || lowerName.includes('cloud') || lowerName.includes('sky')) return '☀️';
  return '🏷️';
}

const suggestionTags = [
  { icon: '🔍', label: '图片识别', type: 'image' },
  { icon: '🎬', label: '视频分析', type: 'video' },
  { icon: '📹', label: '扫描', type: 'camera' },
  { icon: '🤖', label: '什么是机器学习', type: 'text', content: '什么是机器学习？' },
  { icon: '📝', label: '生成复习计划', type: 'text', content: '帮我生成一个学习复习计划' },
  { icon: '💡', label: '更多功能', type: 'text', content: '还有什么功能？' }
];
const renderedContent = props.message.content ? renderMarkdown(props.message.content) : '';
function getColor(idx) {
  return COLORS[idx % COLORS.length];
}
function getTagColor(idx) {
  return TAG_COLORS[idx % TAG_COLORS.length];
}
watch(() => props.message.detections, async (detections) => {
  if (!detections || !detections.length || !imageCanvasRef.value)
    return;
  await nextTick();
  const canvas = imageCanvasRef.value;
  const ctx = canvas.getContext('2d');
  const imageContainer = canvas.parentElement;
  canvas.width = imageContainer.clientWidth;
  canvas.height = imageContainer.clientHeight;
  drawDetections(ctx, detections);
}, { deep: true });
watch(() => props.message.imageUrl, async (url) => {
  if (!url || !imageCanvasRef.value)
    return;
  await nextTick();
  const canvas = imageCanvasRef.value;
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

async function onVideoFrame() {
  console.log('timeupdate 触发');
  console.log('videoVideoRef.value:', videoVideoRef.value);
  console.log('videoCanvasRef.value:', videoCanvasRef.value);
  console.log('props.message.type:', props.message.type);
  if (!videoVideoRef.value || !videoCanvasRef.value || props.message.type !== 'video') {
    console.log('视频或画布未准备好');
    return;
  }

  const video = videoVideoRef.value;
  const canvas = videoCanvasRef.value;
  const ctx = canvas.getContext('2d');

  if (!isVideoModelLoaded) {
    console.log('模型未加载，正在加载...');
    try {
      const result = await loadVideoModel();
      if (!result.success) {
        console.error('模型加载失败:', result.message);
        return;
      }
      isVideoModelLoaded = true;
      console.log('模型加载成功');
    } catch (e) {
      console.error('模型加载异常:', e);
      return;
    }
  }

  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  try {
    const result = await detectObjects(video);
    const valid = result.success ? result.detections.filter(item => item.score > 0.5) : [];
    console.log(`检测到物体数量: ${valid.length}`);

    const colors = ['#FF3B30', '#FF9500', '#FFCC00', '#34C759', '#007AFF', '#5856D6', '#AF52DE', '#FF2D55'];

    valid.forEach((pred, idx) => {
      const color = colors[idx % colors.length];
      const [x, y, w, h] = pred.bbox;

      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);

      const text = `${translateClassName(pred.class)} ${(pred.score * 100).toFixed(1)}%`;
      ctx.fillStyle = color;
      const tw = ctx.measureText(text).width;
      ctx.fillRect(x, y - 24, tw + 8, 20);
      ctx.fillStyle = '#fff';
      ctx.font = '14px Arial';
      ctx.fillText(text, x + 4, y - 6);
    });

    if (valid.length > 0) {
      valid.forEach(det => {
        const className = det.class;
        if (objectCounter.value[className]) {
          objectCounter.value[className]++;
        } else {
          objectCounter.value[className] = 1;
        }
      });

      const uniqueDetections = valid.filter((det, idx, self) =>
        idx === self.findIndex(d => d.class === det.class)
      );
      props.message.detections = uniqueDetections;
      props.message.objectCounter = { ...objectCounter.value };
    }
  } catch (e) {
    console.error('Video detection error:', e);
  }
}

function onVideoLoaded() {
  console.log('视频加载完成');
  console.log('onVideoLoaded - videoVideoRef.value:', videoVideoRef.value);
  console.log('onVideoLoaded - videoCanvasRef.value:', videoCanvasRef.value);
  if (props.message) {
    props.message.videoLoaded = true;
  }
  if (videoVideoRef.value && videoCanvasRef.value) {
    const video = videoVideoRef.value;
    const canvas = videoCanvasRef.value;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    console.log('视频第一帧已绘制到Canvas');
  } else {
    console.error('onVideoLoaded - video或canvas为null');
  }
}

function onVideoEnded() {
  console.log('视频播放结束');
  isVideoPlaying.value = false;
  console.log('物体统计结果:', objectCounter.value);
}

function toggleVideoPlay() {
  console.log('toggleVideoPlay - videoVideoRef.value:', videoVideoRef.value);
  console.log('toggleVideoPlay - videoCanvasRef.value:', videoCanvasRef.value);
  if (!videoVideoRef.value) {
    console.error('toggleVideoPlay - videoVideoRef.value为null');
    return;
  }
  const video = videoVideoRef.value;

  if (video.paused) {
    video.play().then(() => {
      isVideoPlaying.value = true;
      console.log('视频播放开始');
    }).catch(err => {
      console.error('视频播放失败:', err);
    });
  } else {
    video.pause();
    isVideoPlaying.value = false;
    console.log('视频已暂停');
  }
}

watch(() => props.message.videoUrl, async () => {
  await nextTick();
});

onUnmounted(() => {
  if (videoVideoRef.value) {
    videoVideoRef.value.pause();
    videoVideoRef.value.src = '';
    videoVideoRef.value.load();
  }
  if (cameraVideoRef.value) {
    cameraVideoRef.value.pause();
    const stream = cameraVideoRef.value.srcObject;
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  }
});
</script>

<style scoped>
.message-item {
  display: flex;
  gap: 12px;
  padding: 16px;
}

.message-item.animate-in {
  animation: message-fly-in-left 0.5s ease-out;
}

.message-item.animate-in.is-user {
  animation: message-fly-in-right 0.4s ease-out;
}

@keyframes message-fly-in-left {
  0% {
    opacity: 0;
    transform: translateX(-50px);
  }

  60% {
    opacity: 0.9;
    transform: translateX(5px);
  }

  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes message-fly-in-right {
  0% {
    opacity: 0;
    transform: translateX(50px);
  }

  60% {
    opacity: 0.9;
    transform: translateX(-5px);
  }

  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

.message-item.is-user {
  flex-direction: row-reverse;
}

.message-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  background: transparent;
}

.message-item:not(.is-user) .message-avatar {
  background: rgba(255, 255, 255, 0.8);
}

.message-item.is-user .message-avatar {
  background: #F5A623;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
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
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #333333;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.5);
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
  background: rgba(245, 166, 35, 0.9);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #FFFFFF;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.3);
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
  color: #F5A623;
}

.text-message :deep(pre code) {
  background: none;
  padding: 0;
  color: #333333;
}

.text-message :deep(a) {
  color: #F5A623;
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
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  background: #000;
}

.image-container img {
  width: 100%;
  height: auto;
  display: block;
}

.video-canvas {
  display: block;
}

.canvas-container {
  position: relative;
  display: inline-block;
}

.video-controls {
  margin: 15px 0;
}

.video-controls button {
  padding: 8px 16px;
  background: #2563eb;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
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
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 16px;
  margin-top: 12px;
  padding: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.6);
}

.card-ribbon {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
}

.knowledge-card h4 {
  margin: 0 0 8px 0;
  font-size: 15px;
  color: #333333;
}

.recognition-desc {
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #666666;
  line-height: 1.5;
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

.recognition-tips {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px dashed rgba(245, 166, 35, 0.3);
  font-size: 12px;
  color: #888888;
  text-align: center;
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
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 20px 20px 20px 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.5);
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

.suggestion-section {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px dashed rgba(245, 166, 35, 0.3);
}

.suggestion-label {
  font-size: 13px;
  color: #666666;
  margin-bottom: 10px;
  display: block;
}

.suggestion-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.suggestion-tag {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.9);
  border: 1.5px solid rgba(245, 166, 35, 0.3);
  border-radius: 16px;
  color: #555555;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 12px;
}

.suggestion-tag:hover {
  background: rgba(245, 166, 35, 0.15);
  border-color: #F5A623;
  transform: translateY(-1px);
}

.suggestion-tag .tag-icon {
  font-size: 12px;
}

.suggestion-tag .tag-text {
  font-weight: 500;
}
</style>
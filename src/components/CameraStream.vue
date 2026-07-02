<template>
  <div class="camera-stream" v-if="isActive">
    <div class="camera-header">
      <span class="camera-icon">📹</span>
      <span class="camera-title">实时摄像头监测</span>
      <button class="close-btn" @click="$emit('close')">✕</button>
    </div>
    <div class="camera-content" :class="{ 'camera-active': isDetecting }">
      <video ref="videoRef" autoplay playsinline muted class="camera-video" @loadedmetadata="onVideoLoaded"></video>
      <canvas ref="canvasRef" class="detection-overlay"></canvas>
    </div>
    <div class="camera-controls">
      <button class="control-btn" :class="{ active: isDetecting }" @click="toggleDetection">
        {{ isDetecting ? '⏸️ 暂停检测' : '▶️ 开始检测' }}
      </button>
      <button class="control-btn danger" @click="stopCamera">
        📴 关闭
      </button>
    </div>
    <div v-if="detections.length" class="camera-results">
      <h4>🔍 检测到的物体</h4>
      <div class="tags-container">
        <div v-for="(det, idx) in detections" :key="idx" class="tag-item"
          :style="{ backgroundColor: getTagColor(idx) }">
          <span class="tag-dot" :style="{ backgroundColor: getColor(idx) }"></span>
          <span class="tag-name">{{ det.class }}</span>
          <span class="tag-score">{{ (det.score * 100).toFixed(1) }}%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onUnmounted, watch } from 'vue'
import { startVideoDetection, stopVideoDetection, loadModel } from '../models/videoModel'
import { drawDetections } from '../utils/drawUtils'

const props = defineProps({
  isActive: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'detections'])

const videoRef = ref(null)
const canvasRef = ref(null)
const isDetecting = ref(false)
const detections = ref([])

const COLORS = ['#F5A623', '#4A90E2', '#7ED321', '#FF6B9D', '#C084FC', '#4FD1C5']
const TAG_COLORS = ['#FFE4E1', '#E6E6FA', '#E0FFE0', '#FFF3E0', '#E3F2FD', '#FCE4EC']

function getColor(idx) {
  return COLORS[idx % COLORS.length]
}

function getTagColor(idx) {
  return TAG_COLORS[idx % TAG_COLORS.length]
}

async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true })
    if (videoRef.value) {
      videoRef.value.srcObject = stream
    }
  } catch (error) {
    console.error('摄像头启动失败:', error)
    alert('无法访问摄像头，请检查权限设置')
    emit('close')
  }
}

function onVideoLoaded() {
  if (canvasRef.value && videoRef.value) {
    canvasRef.value.width = videoRef.value.videoWidth
    canvasRef.value.height = videoRef.value.videoHeight
  }
}

async function toggleDetection() {
  if (isDetecting.value) {
    stopVideoDetection()
    isDetecting.value = false
    detections.value = []
  } else {
    const loadResult = await loadModel()
    if (!loadResult.success) {
      alert(loadResult.message)
      return
    }
    isDetecting.value = true
    startVideoDetection(videoRef.value, (det) => {
      detections.value = det
      emit('detections', det)
      drawOnCanvas(det)
    })
  }
}

function drawOnCanvas(det) {
  if (!canvasRef.value || !videoRef.value) return

  const ctx = canvasRef.value.getContext('2d')
  ctx.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height)
  drawDetections(ctx, det)
}

function stopCamera() {
  stopVideoDetection()
  isDetecting.value = false
  detections.value = []

  if (videoRef.value?.srcObject) {
    videoRef.value.srcObject.getTracks().forEach(track => track.stop())
    videoRef.value.srcObject = null
  }

  emit('close')
}

watch(() => props.isActive, (newVal) => {
  if (newVal) {
    startCamera()
  } else {
    stopCamera()
  }
})

onUnmounted(() => {
  stopCamera()
})
</script>

<style scoped>
.camera-stream {
  position: fixed;
  top: 80px;
  right: 20px;
  width: 380px;
  background: #FFFFFF;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(74, 144, 226, 0.2);
  z-index: 1000;
  border: 3px solid #4A90E2;
}

.camera-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
}

.camera-icon {
  font-size: 18px;
}

.camera-title {
  font-size: 15px;
  font-weight: 600;
  color: #FFFFFF;
}

.close-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: #FFFFFF;
  cursor: pointer;
  border-radius: 50%;
  transition: all 0.3s;
  font-size: 14px;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.camera-content {
  position: relative;
  background: #000;
  border-bottom: 3px solid #4A90E2;
}

.camera-content.camera-active {
  animation: sun-focus 2s ease-in-out infinite;
}

@keyframes sun-focus {

  0%,
  100% {
    box-shadow: inset 0 0 0 0 rgba(245, 166, 35, 0);
    border-bottom-color: #4A90E2;
  }

  50% {
    box-shadow: inset 0 0 20px 5px rgba(245, 166, 35, 0.3);
    border-bottom-color: #F5A623;
  }
}

.camera-video {
  width: 100%;
  height: auto;
  display: block;
}

.detection-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.camera-controls {
  display: flex;
  gap: 10px;
  padding: 14px;
}

.control-btn {
  flex: 1;
  padding: 11px;
  background: #E8F4FD;
  border: 2px solid #4A90E2;
  border-radius: 12px;
  color: #4A90E2;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.control-btn:hover {
  background: #4A90E2;
  color: #FFFFFF;
}

.control-btn.active {
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
  color: #FFFFFF;
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.3);
}

.control-btn.danger {
  border-color: #FF6B6B;
  color: #FF6B6B;
}

.control-btn.danger:hover {
  background: #FF6B6B;
  color: #FFFFFF;
}

.camera-results {
  padding: 14px;
  background: #F5F9FF;
  max-height: 150px;
  overflow-y: auto;
}

.camera-results h4 {
  margin: 0 0 10px 0;
  font-size: 14px;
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
  font-size: 11px;
}

.camera-results::-webkit-scrollbar {
  width: 6px;
}

.camera-results::-webkit-scrollbar-track {
  background: rgba(74, 144, 226, 0.1);
  border-radius: 3px;
}

.camera-results::-webkit-scrollbar-thumb {
  background: rgba(74, 144, 226, 0.3);
  border-radius: 3px;
}
</style>

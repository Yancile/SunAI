<template>
  <div class="camera-stream" v-if="isActive"
    :style="{ top: position.y + 'px', left: position.x + 'px', width: size.w + 'px', height: size.h + 'px' }"
    @mousedown="onMouseDown" @touchstart="onTouchStart">
    <div class="camera-header">
      <span class="camera-icon">📹</span>
      <span class="camera-title">实时人脸检测</span>
      <div class="header-actions">
        <button class="action-btn" @click="toggleMinimize" title="最小化">
          {{ isMinimized ? '▢' : '▫' }}
        </button>
        <button class="action-btn" @click="toggleFullscreen" title="全屏">
          {{ isFullscreen ? '⛶' : '⛶' }}
        </button>
        <button class="close-btn" @click="handleClose">✕</button>
      </div>
    </div>
    <div class="camera-body">
      <div class="camera-content" :class="{ 'camera-active': isDetecting }">
        <video ref="videoRef" autoplay playsinline muted class="camera-video-hidden"></video>
        <canvas ref="canvasRef" class="camera-canvas"></canvas>
        <div v-if="!isDetecting && !cameraStarted" class="camera-placeholder">
          <span class="placeholder-icon">📷</span>
          <span class="placeholder-text">点击"开始检测"启动摄像头</span>
        </div>
      </div>
      <div class="camera-sidebar" v-if="!isMinimized">
        <div class="sidebar-section stats-section">
          <h4>📊 实时数据</h4>
          <div class="stats-grid">
            <div class="stat-item">
              <span class="stat-value">{{ formatTime(detectionDuration) }}</span>
              <span class="stat-label">检测时长</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ totalFrames }}</span>
              <span class="stat-label">检测帧数</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ currentFaceCount }}</span>
              <span class="stat-label">当前人数</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ maxFaceCount }}</span>
              <span class="stat-label">最多人数</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ totalDetected }}</span>
              <span class="stat-label">累计检测</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ avgConfidence }}%</span>
              <span class="stat-label">平均置信度</span>
            </div>
          </div>
        </div>
        <div class="sidebar-section results-section">
          <h4>🔍 检测结果</h4>
          <div v-if="detections.length > 0" class="detection-list">
            <div v-for="(det, idx) in detections" :key="idx" class="detection-item"
              :style="{ borderColor: getColor(idx) }">
              <span class="detection-dot" :style="{ backgroundColor: getColor(idx) }"></span>
              <div class="detection-info">
                <span class="detection-class">{{ translateClassName(det.class) }}</span>
                <span class="detection-score">{{ (det.score * 100).toFixed(1) }}%</span>
              </div>
            </div>
          </div>
          <div v-else class="empty-results">
            <span>暂无检测结果</span>
          </div>
        </div>
        <div class="sidebar-section history-section">
          <h4>📈 检测历史</h4>
          <div class="history-chart">
            <div v-for="(count, idx) in recentCounts.slice(-10)" :key="idx" class="chart-bar"
              :style="{ height: (count / maxFaceCount * 100 || 0) + '%' }">
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="camera-controls" v-if="!isMinimized">
      <button class="control-btn" :class="{ active: isDetecting }" @click="toggleDetection">
        {{ isDetecting ? '⏸️ 暂停检测' : '▶️ 开始检测' }}
      </button>
      <button v-if="hasDetectionData" class="control-btn report-btn" @click="showReportModal = true">
        📄 生成报告
      </button>
      <button class="control-btn danger" @click="handleClose">
        📴 关闭
      </button>
    </div>
    <div class="resize-handle" @mousedown.stop="onResizeStart" @touchstart.stop="onTouchResizeStart">
      ⬛
    </div>
    <div v-if="showReportModal" class="modal-overlay" @click.self="showReportModal = false">
      <div class="report-modal">
        <div class="modal-header">
          <h3>📄 生成检测报告</h3>
          <button class="modal-close" @click="showReportModal = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="report-summary">
            <div class="summary-row">
              <span class="summary-label">检测时长</span>
              <span class="summary-value">{{ formatTime(detectionDuration) }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-label">检测帧数</span>
              <span class="summary-value">{{ totalFrames }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-label">累计检测人数</span>
              <span class="summary-value">{{ totalDetected }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-label">最大同时检测人数</span>
              <span class="summary-value">{{ maxFaceCount }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-label">平均置信度</span>
              <span class="summary-value">{{ avgConfidence }}%</span>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="modal-btn cancel" @click="showReportModal = false">取消</button>
          <button class="modal-btn confirm" @click="generateReport">确认生成</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onUnmounted, watch, computed } from 'vue'
import { loadFaceModel, detectFaces } from '../models/faceModel'
import { generateStudyReport } from '../models/textModel'
import { translateClassName } from '../utils/translateUtils'

const props = defineProps({
  isActive: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'detections', 'generateReport'])

const videoRef = ref(null)
const canvasRef = ref(null)
const isDetecting = ref(false)
const detections = ref([])
const isMinimized = ref(false)
const isFullscreen = ref(false)
const cameraStarted = ref(false)
const showReportModal = ref(false)
let animationFrameId = null
let isModelLoaded = false
let startTime = null
let timerInterval = null

const position = reactive({
  x: 100,
  y: 100
})

const size = reactive({
  w: 850,
  h: 520
})

const isDragging = ref(false)
const dragStart = reactive({ x: 0, y: 0 })
const isResizing = ref(false)
const resizeStart = reactive({ x: 0, y: 0, w: 0, h: 0 })

const detectionDuration = ref(0)
const totalFrames = ref(0)
const currentFaceCount = ref(0)
const maxFaceCount = ref(0)
const totalDetected = ref(0)
const confidenceSum = ref(0)
const recentCounts = ref([])

const COLORS = ['#FF3B30', '#FF9500', '#FFCC00', '#34C759', '#007AFF', '#5856D6', '#AF52DE', '#FF2D55']

function getColor(idx) {
  return COLORS[idx % COLORS.length]
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

const avgConfidence = computed(() => {
  if (totalFrames.value === 0) return '0.0'
  return (confidenceSum.value / totalFrames.value).toFixed(1)
})

const hasDetectionData = computed(() => {
  return totalFrames.value > 0
})

async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true })
    if (videoRef.value) {
      videoRef.value.srcObject = stream
      cameraStarted.value = true
    }
  } catch (error) {
    console.error('摄像头启动失败:', error)
    alert('无法访问摄像头，请检查权限设置')
    emit('close')
  }
}

function onVideoLoaded() {
  if (canvasRef.value && videoRef.value) {
    canvasRef.value.width = videoRef.value.videoWidth || 640
    canvasRef.value.height = videoRef.value.videoHeight || 480
  }
}

async function toggleDetection() {
  if (isDetecting.value) {
    stopDetection()
  } else {
    await startDetection()
  }
}

async function startDetection() {
  if (!videoRef.value || !canvasRef.value) return

  if (!isModelLoaded) {
    const loadResult = await loadFaceModel()
    if (!loadResult.success) {
      alert(loadResult.message)
      return
    }
    isModelLoaded = true
  }

  isDetecting.value = true
  startTime = Date.now()
  detectionDuration.value = 0

  timerInterval = setInterval(() => {
    detectionDuration.value = Math.floor((Date.now() - startTime) / 1000)
  }, 1000)

  videoRef.value.play()
  runDetectionLoop()
}

function runDetectionLoop() {
  if (!videoRef.value || !canvasRef.value) return

  const video = videoRef.value
  const canvas = canvasRef.value
  const ctx = canvas.getContext('2d')

  const detectFrame = async () => {
    if (!video || !isDetecting.value) {
      return
    }

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

    try {
      const result = await detectFaces(video)
      const valid = result.success ? result.detections.filter(item => item.score > 0.5) : []

      totalFrames.value++
      currentFaceCount.value = valid.length

      if (valid.length > maxFaceCount.value) {
        maxFaceCount.value = valid.length
      }

      totalDetected.value += valid.length

      if (valid.length > 0) {
        const avg = valid.reduce((sum, det) => sum + det.score, 0) / valid.length
        confidenceSum.value += avg
      }

      recentCounts.value.push(valid.length)

      valid.forEach((pred, idx) => {
        const color = COLORS[idx % COLORS.length]
        const [x, y, w, h] = pred.bbox

        ctx.strokeStyle = color
        ctx.lineWidth = 3
        ctx.strokeRect(x, y, w, h)

        ctx.fillStyle = `${color}40`
        ctx.fillRect(x, y, w, h)

        const text = `${translateClassName(pred.class)} ${(pred.score * 100).toFixed(1)}%`
        ctx.fillStyle = color
        const tw = ctx.measureText(text).width
        ctx.fillRect(x, y - 24, tw + 8, 20)
        ctx.fillStyle = '#fff'
        ctx.font = '14px Arial'
        ctx.fillText(text, x + 4, y - 6)
      })

      if (valid.length > 0) {
        detections.value = valid
        emit('detections', detections.value)
      } else {
        detections.value = []
      }
    } catch (e) {
      console.error('Camera detection error:', e)
    }

    animationFrameId = requestAnimationFrame(detectFrame)
  }

  detectFrame()
}

function stopDetection() {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
    animationFrameId = null
  }

  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }

  isDetecting.value = false
}

async function generateReport() {
  showReportModal.value = false

  const reportData = {
    duration: formatTime(detectionDuration.value),
    totalFrames: totalFrames.value,
    totalDetected: totalDetected.value,
    maxFaceCount: maxFaceCount.value,
    avgConfidence: avgConfidence.value,
    currentFaceCount: currentFaceCount.value
  }

  emit('generateReport', reportData)
}

function stopCamera() {
  stopDetection()

  if (videoRef.value?.srcObject) {
    videoRef.value.srcObject.getTracks().forEach(track => track.stop())
    videoRef.value.srcObject = null
  }

  cameraStarted.value = false
}

function handleClose() {
  stopCamera()
  emit('close')
}

function onMouseDown(e) {
  if (e.target.classList.contains('control-btn') ||
    e.target.classList.contains('close-btn') ||
    e.target.classList.contains('action-btn') ||
    e.target.classList.contains('resize-handle')) {
    return
  }

  isDragging.value = true
  dragStart.x = e.clientX - position.x
  dragStart.y = e.clientY - position.y

  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseUp)
}

function onMouseMove(e) {
  if (!isDragging.value) return

  position.x = e.clientX - dragStart.x
  position.y = e.clientY - dragStart.y
}

function onMouseUp() {
  isDragging.value = false
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseup', onMouseUp)
}

function onTouchStart(e) {
  if (e.target.classList.contains('control-btn') ||
    e.target.classList.contains('close-btn') ||
    e.target.classList.contains('action-btn') ||
    e.target.classList.contains('resize-handle')) {
    return
  }

  isDragging.value = true
  const touch = e.touches[0]
  dragStart.x = touch.clientX - position.x
  dragStart.y = touch.clientY - position.y

  document.addEventListener('touchmove', onTouchMove)
  document.addEventListener('touchend', onTouchEnd)
}

function onTouchMove(e) {
  if (!isDragging.value) return

  const touch = e.touches[0]
  position.x = touch.clientX - dragStart.x
  position.y = touch.clientY - dragStart.y
}

function onTouchEnd() {
  isDragging.value = false
  document.removeEventListener('touchmove', onTouchMove)
  document.removeEventListener('touchend', onTouchEnd)
}

function onResizeStart(e) {
  isResizing.value = true
  resizeStart.x = e.clientX
  resizeStart.y = e.clientY
  resizeStart.w = size.w
  resizeStart.h = size.h

  document.addEventListener('mousemove', onResizeMove)
  document.addEventListener('mouseup', onResizeUp)
}

function onResizeMove(e) {
  if (!isResizing.value) return

  const deltaX = e.clientX - resizeStart.x
  const deltaY = e.clientY - resizeStart.y

  size.w = Math.max(500, Math.min(resizeStart.w + deltaX, window.innerWidth - position.x))
  size.h = Math.max(300, Math.min(resizeStart.h + deltaY, window.innerHeight - position.y))

  if (canvasRef.value) {
    canvasRef.value.width = Math.max(320, size.w - 220)
    canvasRef.value.height = Math.max(200, size.h - 100)
  }
}

function onResizeUp() {
  isResizing.value = false
  document.removeEventListener('mousemove', onResizeMove)
  document.removeEventListener('mouseup', onResizeUp)
}

function onTouchResizeStart(e) {
  isResizing.value = true
  const touch = e.touches[0]
  resizeStart.x = touch.clientX
  resizeStart.y = touch.clientY
  resizeStart.w = size.w
  resizeStart.h = size.h

  document.addEventListener('touchmove', onTouchResizeMove)
  document.addEventListener('touchend', onTouchResizeEnd)
}

function onTouchResizeMove(e) {
  if (!isResizing.value) return

  const touch = e.touches[0]
  const deltaX = touch.clientX - resizeStart.x
  const deltaY = e.clientY - resizeStart.y

  size.w = Math.max(500, Math.min(resizeStart.w + deltaX, window.innerWidth - position.x))
  size.h = Math.max(300, Math.min(resizeStart.h + deltaY, window.innerHeight - position.y))

  if (canvasRef.value) {
    canvasRef.value.width = Math.max(320, size.w - 220)
    canvasRef.value.height = Math.max(200, size.h - 100)
  }
}

function onTouchResizeEnd() {
  isResizing.value = false
  document.removeEventListener('touchmove', onTouchResizeMove)
  document.removeEventListener('touchend', onTouchResizeEnd)
}

function toggleMinimize() {
  isMinimized.value = !isMinimized.value
  if (isMinimized.value) {
    stopDetection()
  }
}

function toggleFullscreen() {
  isFullscreen.value = !isFullscreen.value
  if (isFullscreen.value) {
    position.x = 0
    position.y = 0
    size.w = window.innerWidth
    size.h = window.innerHeight
  } else {
    position.x = 100
    position.y = 100
    size.w = 850
    size.h = 520
  }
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
  if (timerInterval) {
    clearInterval(timerInterval)
  }
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseup', onMouseUp)
  document.removeEventListener('touchmove', onTouchMove)
  document.removeEventListener('touchend', onTouchEnd)
  document.removeEventListener('mousemove', onResizeMove)
  document.removeEventListener('mouseup', onResizeUp)
  document.removeEventListener('touchmove', onTouchResizeMove)
  document.removeEventListener('touchend', onTouchResizeEnd)
})
</script>

<style scoped>
.camera-stream {
  position: fixed;
  background: #FFFFFF;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(85, 168, 75, 0.3);
  z-index: 99999;
  border: 3px solid #55A84B;
  cursor: move;
  min-width: 500px;
  min-height: 300px;
  pointer-events: auto;
}

.camera-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: linear-gradient(135deg, #55A84B 0%, #3D8B37 100%);
  user-select: none;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: #FFFFFF;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.3s;
  font-size: 12px;
}

.action-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.camera-icon {
  font-size: 16px;
}

.camera-title {
  font-size: 14px;
  font-weight: 600;
  color: #FFFFFF;
}

.close-btn {
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: #FFFFFF;
  cursor: pointer;
  border-radius: 50%;
  transition: all 0.3s;
  font-size: 12px;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.camera-body {
  display: flex;
  height: calc(100% - 100px);
}

.camera-content {
  flex: 1;
  position: relative;
  background: #000;
  border-right: 2px solid #55A84B;
  min-width: 320px;
}

.camera-content.camera-active {
  animation: sun-focus 2s ease-in-out infinite;
}

@keyframes sun-focus {

  0%,
  100% {
    box-shadow: inset 0 0 0 0 rgba(245, 166, 35, 0);
  }

  50% {
    box-shadow: inset 0 0 20px 5px rgba(245, 166, 35, 0.3);
  }
}

.camera-video-hidden {
  position: absolute;
  visibility: hidden;
  width: 0;
  height: 0;
  pointer-events: none;
}

.camera-canvas {
  width: 100%;
  height: 100%;
  display: block;
}

.camera-placeholder {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #666;
}

.placeholder-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.placeholder-text {
  font-size: 14px;
}

.camera-sidebar {
  width: 200px;
  background: #F8FBFF;
  display: flex;
  flex-direction: column;
  padding: 10px;
  overflow-y: auto;
}

.sidebar-section {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 10px;
  margin-bottom: 10px;
  border: 1px solid #E8F0FE;
}

.sidebar-section h4 {
  margin: 0 0 8px 0;
  font-size: 12px;
  color: #55A84B;
  font-weight: 600;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.stat-item {
  text-align: center;
  padding: 6px;
  background: #F5F9FF;
  border-radius: 8px;
}

.stat-value {
  display: block;
  font-size: 16px;
  font-weight: 700;
  color: #333;
}

.stat-label {
  display: block;
  font-size: 10px;
  color: #888;
  margin-top: 2px;
}

.detection-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 100px;
  overflow-y: auto;
}

.detection-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px;
  background: #F5F9FF;
  border-radius: 8px;
  border-left: 3px solid;
}

.detection-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.detection-info {
  flex: 1;
  display: flex;
  justify-content: space-between;
}

.detection-class {
  font-size: 12px;
  font-weight: 500;
  color: #333;
}

.detection-score {
  font-size: 11px;
  color: #55A84B;
}

.empty-results {
  text-align: center;
  padding: 10px;
  color: #999;
  font-size: 12px;
}

.history-chart {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 60px;
  padding: 5px 0;
}

.chart-bar {
  flex: 1;
  background: linear-gradient(180deg, #55A84B 0%, #3D8B37 100%);
  border-radius: 4px 4px 0 0;
  margin: 0 2px;
  min-height: 4px;
  transition: height 0.3s ease;
}

.camera-controls {
  display: flex;
  gap: 8px;
  padding: 10px;
  border-top: 2px solid #55A84B;
}

.control-btn {
  flex: 1;
  padding: 10px;
  background: #E8F4FD;
  border: 2px solid #55A84B;
  border-radius: 12px;
  color: #55A84B;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.control-btn:hover {
  background: #55A84B;
  color: #FFFFFF;
}

.control-btn.active {
  background: linear-gradient(135deg, #55A84B 0%, #3D8B37 100%);
  color: #FFFFFF;
  box-shadow: 0 4px 12px rgba(85, 168, 75, 0.3);
}

.control-btn.danger {
  border-color: #FF6B6B;
  color: #FF6B6B;
}

.control-btn.danger:hover {
  background: #FF6B6B;
  color: #FFFFFF;
}

.control-btn.report-btn {
  border-color: #4A90E2;
  color: #4A90E2;
}

.control-btn.report-btn:hover {
  background: #4A90E2;
  color: #FFFFFF;
}

.resize-handle {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: nwse-resize;
  font-size: 14px;
  color: #55A84B;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 6px;
  opacity: 0.6;
  transition: opacity 0.3s;
}

.resize-handle:hover {
  opacity: 1;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100000;
}

.report-modal {
  background: #FFFFFF;
  border-radius: 20px;
  width: 400px;
  max-width: 90%;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  border: 2px solid #55A84B;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: linear-gradient(135deg, #55A84B 0%, #3D8B37 100%);
  border-radius: 18px 18px 0 0;
}

.modal-header h3 {
  margin: 0;
  color: #FFFFFF;
  font-size: 16px;
}

.modal-close {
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
  font-size: 14px;
}

.modal-close:hover {
  background: rgba(255, 255, 255, 0.3);
}

.modal-body {
  padding: 20px;
}

.report-summary {
  background: #F8FBFF;
  border-radius: 12px;
  padding: 16px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #E8F0FE;
}

.summary-row:last-child {
  border-bottom: none;
}

.summary-label {
  color: #666;
  font-size: 14px;
}

.summary-value {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.modal-footer {
  display: flex;
  gap: 10px;
  padding: 16px 20px;
  border-top: 1px solid #E8F0FE;
}

.modal-btn {
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: 2px solid;
  transition: all 0.3s;
}

.modal-btn.cancel {
  border-color: #DDDDDD;
  color: #666;
  background: #F5F5F5;
}

.modal-btn.cancel:hover {
  background: #E8E8E8;
}

.modal-btn.confirm {
  border-color: #55A84B;
  color: #FFFFFF;
  background: linear-gradient(135deg, #55A84B 0%, #3D8B37 100%);
}

.modal-btn.confirm:hover {
  box-shadow: 0 4px 12px rgba(85, 168, 75, 0.3);
}

.camera-sidebar::-webkit-scrollbar {
  width: 4px;
}

.camera-sidebar::-webkit-scrollbar-track {
  background: rgba(74, 144, 226, 0.1);
  border-radius: 2px;
}

.camera-sidebar::-webkit-scrollbar-thumb {
  background: rgba(74, 144, 226, 0.3);
  border-radius: 2px;
}

.detection-list::-webkit-scrollbar {
  width: 4px;
}

.detection-list::-webkit-scrollbar-track {
  background: rgba(74, 144, 226, 0.1);
  border-radius: 2px;
}

.detection-list::-webkit-scrollbar-thumb {
  background: rgba(74, 144, 226, 0.3);
  border-radius: 2px;
}
</style>
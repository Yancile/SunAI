<template>
  <div class="workspace">
    <div class="chat-container" :style="{ backgroundImage: `url(${chatStore.backgroundImage})` }">
      <div class="chat-body">
        <MessageList :messages="sessionStore.currentMessages" :isTyping="isTyping"
          @generateReport="handleGenerateReport" @suggestion="handleSuggestion" />
      </div>

      <InputArea :cameraActive="showCamera" @send="handleSendMessage" @upload="handleFileUpload"
        @toggleCamera="toggleCamera" />
    </div>

    <CameraStream :isActive="showCamera" @close="showCamera = false" @detections="handleCameraDetections"
      @generateReport="handleCameraReport" />

    <div v-if="showRainbow" class="rainbow-overlay">
      <div class="rainbow">🌈</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import MessageList from '../components/MessageList.vue'
import InputArea from '../components/InputArea.vue'
import CameraStream from '../components/CameraStream.vue'
import { chatStore } from '../stores/chatStore'
import { useSessionStore } from '../stores/sessionStore'
import { sendMessage, generateStudyReport } from '../models/textModel'
import { classifyImage, loadModel as loadImageModel } from '../models/imageModel'
import { translateClassName } from '../utils/translateUtils'
import { detectObjects, loadModel as loadVideoModel } from '../models/videoModel'
import { setModelStatus, setDetectionCount, setTyping } from '../stores/chatStore'

const sessionStore = useSessionStore()

const isTyping = ref(false)
const showCamera = ref(false)
const showRainbow = ref(false)

async function handleSendMessage(text) {
  sessionStore.addMessage({
    role: 'user',
    type: 'text',
    content: text,
    animate: true
  })

  isTyping.value = true
  setTyping(true)

  const result = await sendMessage([
    { role: 'system', content: '你是一个智能学习助手，请用友好的语言提供学习建议和知识讲解。使用markdown格式输出。' },
    { role: 'user', content: text }
  ])

  isTyping.value = false
  setTyping(false)

  if (result.success) {
    sessionStore.addMessage({
      role: 'assistant',
      type: 'text',
      content: result.content,
      animate: true
    })
  } else {
    sessionStore.addMessage({
      role: 'assistant',
      type: 'text',
      content: `❌ ${result.message}`,
      animate: true
    })
  }
}

async function handleFileUpload({ type, file, url }) {
  if (type === 'video') {
    sessionStore.addMessage({
      role: 'user',
      type: 'text',
      content: `上传了视频: ${file.name}`,
      animate: true
    })
  } else {
    sessionStore.addMessage({
      role: 'user',
      type: type,
      [type + 'Url']: url,
      fileName: file.name,
      animate: true
    })
  }

  isTyping.value = true
  setTyping(true)

  if (type === 'image') {
    const img = new Image()
    img.onload = async () => {
      await lazyLoadImageModel()
      const result = await classifyImage(img)

      if (result.success) {
        const predictions = result.predictions
        predictions.forEach(pred => {
          pred.chineseName = translateClassName(pred.className)
        })

        const messages = sessionStore.currentMessages
        const lastMsg = messages[messages.length - 1]
        lastMsg.predictions = predictions
        sessionStore.saveCurrentSession()
      }

      isTyping.value = false
      setTyping(false)
    }
    img.src = url
  } else if (type === 'video') {
    isTyping.value = false
    setTyping(false)

    sessionStore.addMessage({
      role: 'assistant',
      type: 'video',
      videoUrl: url,
      fileName: file.name,
      animate: true
    })
  }
}

async function handleCameraReport(reportData) {
  isTyping.value = true
  setTyping(true)

  const reportContent = `
## 📄 人脸检测报告

### 📊 检测统计

- **检测时长**: ${reportData.duration}
- **检测帧数**: ${reportData.totalFrames} 帧
- **累计检测人数**: ${reportData.totalDetected} 人次
- **最大同时检测人数**: ${reportData.maxFaceCount} 人
- **平均置信度**: ${reportData.avgConfidence}%

### 🎯 检测结果

本次实时人脸检测共检测到 **${reportData.totalDetected}** 人次，最多同时检测到 **${reportData.maxFaceCount}** 人。检测过程中的平均置信度为 **${reportData.avgConfidence}%**，表明检测结果较为可靠。

### 💡 学习建议

1. 可以尝试在不同光照条件下进行检测，观察检测效果的变化
2. 多人同时检测时，注意保持适当距离以获得更好的检测效果
3. 检测时长较长时，建议定期休息以避免疲劳
  `.trim()

  isTyping.value = false
  setTyping(false)

  sessionStore.addMessage({
    role: 'assistant',
    type: 'report',
    content: reportContent,
    animate: true
  })
  showRainbowAnimation()
}

async function handleGenerateReport(message) {
  if (!message.objectCounter || Object.keys(message.objectCounter).length === 0) return

  isTyping.value = true
  setTyping(true)

  const result = await generateStudyReport(message.objectCounter)

  isTyping.value = false
  setTyping(false)
  message.reportGenerated = true

  if (result.success) {
    sessionStore.addMessage({
      role: 'assistant',
      type: 'report',
      content: result.content,
      animate: true
    })
    showRainbowAnimation()
  } else {
    sessionStore.addMessage({
      role: 'assistant',
      type: 'text',
      content: `❌ 生成报告失败: ${result.message}`,
      animate: true
    })
  }
}

function showRainbowAnimation() {
  showRainbow.value = true
  setTimeout(() => {
    showRainbow.value = false
  }, 3000)
}

function handleQuickAction(action) {
  if (action.type === 'text') {
    handleSendMessage(action.content)
  } else if (action.type === 'image') {
    document.querySelector('input[type="file"][accept="image/*"]')?.click()
  } else if (action.type === 'video') {
    document.querySelector('input[type="file"][accept="video/*"]')?.click()
  } else if (action.type === 'camera') {
    toggleCamera()
  }
}

function handleSuggestion(action) {
  handleQuickAction(action)
}

function toggleCamera() {
  showCamera.value = !showCamera.value
}

function handleCameraDetections(detections) {
  setDetectionCount(detections.length)
}

async function loadModels() {
  setModelStatus('text', '已加载')
  setModelStatus('image', '准备中')
  setModelStatus('video', '准备中')
}

async function lazyLoadImageModel() {
  const status = setModelStatus('image', '加载中')
  try {
    const result = await loadImageModel()
    setModelStatus('image', result.success ? '已加载' : '加载失败')
    return result
  } catch {
    setModelStatus('image', '加载失败')
    return { success: false }
  }
}

async function lazyLoadVideoModel() {
  const status = setModelStatus('video', '加载中')
  try {
    const result = await loadVideoModel()
    setModelStatus('video', result.success ? '已加载' : '加载失败')
    return result
  } catch {
    setModelStatus('video', '加载失败')
    return { success: false }
  }
}

function handleBeforeUnload() {
  sessionStore.saveCurrentSession()
}

watch(() => sessionStore.currentSessionId, () => {
  sessionStore.initWelcomeMessage()
})

onMounted(() => {
  sessionStore.loadFromStorage()
  if (sessionStore.sessions.length === 0) {
    sessionStore.createNewSession()
  }
  loadModels()
  window.addEventListener('beforeunload', handleBeforeUnload)
})

onUnmounted(() => {
  window.removeEventListener('beforeunload', handleBeforeUnload)
  sessionStore.saveCurrentSession()
})
</script>

<style scoped>
.workspace {
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: relative;
}

.workspace::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 0;
}

.workspace>*:not(.camera-stream) {
  position: relative;
  z-index: 1;
}

.chat-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-width: 80%;
  margin: 0 auto;
  width: 100%;
  position: relative;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center center;
  background-attachment: fixed;
}

.chat-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 0;
}

.chat-container>* {
  position: relative;
  z-index: 1;
}

.chat-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: transparent;
  margin-top: 20px;
}

.rainbow-overlay {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2000;
  pointer-events: none;
}

.rainbow {
  font-size: 120px;
  animation: rainbow-pop 1s ease-out forwards;
}

@keyframes rainbow-pop {
  0% {
    transform: scale(0) rotate(-10deg);
    opacity: 0;
  }

  50% {
    transform: scale(1.2) rotate(5deg);
    opacity: 1;
  }

  100% {
    transform: scale(1) rotate(0deg);
    opacity: 0;
  }
}
</style>
<template>
  <div class="workspace" :class="{ 'loading': isLoading }">
    <div v-if="isLoading" class="loading-screen">
      <div class="sun-loader">☀️</div>
      <div class="cloud-loader cloud-1">☁️</div>
      <div class="cloud-loader cloud-2">☁️</div>
      <div class="loading-text">正在准备学习助手...</div>
    </div>

    <div class="chat-container" v-show="!isLoading">
      <div class="chat-body">
        <WelcomeZone v-if="messages.length === 0" @action="handleQuickAction" />
        <MessageList :messages="messages" :isTyping="isTyping" @generateReport="handleGenerateReport" />
      </div>

      <InputArea :cameraActive="showCamera" @send="handleSendMessage" @upload="handleFileUpload"
        @toggleCamera="toggleCamera" />

      <StatusBar />
    </div>

    <CameraStream :isActive="showCamera" @close="showCamera = false" @detections="handleCameraDetections" />

    <div v-if="showRainbow" class="rainbow-overlay">
      <div class="rainbow">🌈</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import WelcomeZone from '../components/WelcomeZone.vue'
import MessageList from '../components/MessageList.vue'
import InputArea from '../components/InputArea.vue'
import StatusBar from '../components/StatusBar.vue'
import CameraStream from '../components/CameraStream.vue'
import { sendMessage, generateStudyReport } from '../models/textModel'
import { classifyImage, loadModel as loadImageModel } from '../models/imageModel'
import { detectObjects, loadModel as loadVideoModel } from '../models/videoModel'
import { setModelStatus, setDetectionCount, setTyping } from '../stores/chatStore'

const messages = ref([])
const isTyping = ref(false)
const showCamera = ref(false)
const isLoading = ref(true)
const showRainbow = ref(false)

async function handleSendMessage(text) {
  messages.value.push({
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
    messages.value.push({
      role: 'assistant',
      type: 'text',
      content: result.content,
      animate: true
    })
  } else {
    messages.value.push({
      role: 'assistant',
      type: 'text',
      content: `❌ ${result.message}`,
      animate: true
    })
  }
}

async function handleFileUpload({ type, file, url }) {
  messages.value.push({
    role: 'user',
    type: type,
    [type + 'Url']: url,
    fileName: file.name,
    animate: true
  })

  isTyping.value = true
  setTyping(true)

  if (type === 'image') {
    const img = new Image()
    img.onload = async () => {
      const result = await classifyImage(img)
      isTyping.value = false
      setTyping(false)

      if (result.success) {
        const lastMsg = messages.value[messages.value.length - 1]
        lastMsg.predictions = result.predictions
      }
    }
    img.src = url
  } else if (type === 'video') {
    const video = document.createElement('video')
    video.onloadedmetadata = async () => {
      const result = await detectObjects(video)
      isTyping.value = false
      setTyping(false)

      if (result.success) {
        const lastMsg = messages.value[messages.value.length - 1]
        lastMsg.detections = result.detections
        setDetectionCount(result.detections.length)
      }
    }
    video.src = url
  }
}

async function handleGenerateReport(message) {
  if (!message.detections || !message.detections.length) return

  isTyping.value = true
  setTyping(true)

  const result = await generateStudyReport(message.detections)

  isTyping.value = false
  setTyping(false)
  message.reportGenerated = true

  if (result.success) {
    messages.value.push({
      role: 'assistant',
      type: 'report',
      content: result.content,
      animate: true
    })
    showRainbowAnimation()
  } else {
    messages.value.push({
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

function toggleCamera() {
  showCamera.value = !showCamera.value
}

function handleCameraDetections(detections) {
  setDetectionCount(detections.length)
}

async function loadModels() {
  setModelStatus('text', '加载中')
  setModelStatus('image', '加载中')
  setModelStatus('video', '加载中')

  await Promise.all([
    loadImageModel().then(res => {
      setModelStatus('image', res.success ? '已加载' : '加载失败')
    }),
    loadVideoModel().then(res => {
      setModelStatus('video', res.success ? '已加载' : '加载失败')
    })
  ])

  setModelStatus('text', '已加载')

  setTimeout(() => {
    isLoading.value = false
  }, 500)
}

onMounted(() => {
  loadModels()
})
</script>

<style scoped>
.workspace {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 70px);
  background: linear-gradient(180deg, #E8F4FD 0%, #F5F9FF 100%);
  position: relative;
  overflow: hidden;
}

.loading-screen {
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, #4A90E2 0%, #E8F4FD 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.sun-loader {
  font-size: 80px;
  animation: sun-rise 1.5s ease-out forwards;
}

@keyframes sun-rise {
  0% {
    transform: translateY(100px) scale(0.5);
    opacity: 0;
  }

  100% {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

.cloud-loader {
  position: absolute;
  font-size: 40px;
  opacity: 0;
}

.cloud-1 {
  top: 20%;
  left: 20%;
  animation: cloud-float-in 1s ease-out 0.5s forwards;
}

.cloud-2 {
  top: 30%;
  right: 25%;
  animation: cloud-float-in 1s ease-out 0.8s forwards;
}

@keyframes cloud-float-in {
  0% {
    transform: translateX(-50px);
    opacity: 0;
  }

  100% {
    transform: translateX(0);
    opacity: 0.8;
  }
}

.loading-text {
  margin-top: 30px;
  font-size: 16px;
  color: #fff;
  animation: fade-in 0.5s ease-out 1s forwards;
  opacity: 0;
}

@keyframes fade-in {
  to {
    opacity: 1;
  }
}

.chat-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
}

.chat-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: transparent;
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

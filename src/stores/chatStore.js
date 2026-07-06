import { reactive } from 'vue'

export const chatStore = reactive({
  messages: [],
  isTyping: false,
  showCamera: false,
  cameraOn: false,
  themeColor: '#8b5cf6',
  backgroundImage: '/backgroud.jpeg',
  modelStatus: {
    text: '未加载',
    image: '未加载',
    video: '未加载'
  },
  detectionCount: 0
})

export function addMessage(message) {
  chatStore.messages.push({
    id: Date.now(),
    ...message
  })
}

export function setTyping(isTyping) {
  chatStore.isTyping = isTyping
}

export function toggleCamera() {
  chatStore.showCamera = !chatStore.showCamera
}

export function setCameraOn(isOn) {
  chatStore.cameraOn = isOn
}

export function setThemeColor(color) {
  chatStore.themeColor = color
}

export function setBackgroundImage(imagePath) {
  chatStore.backgroundImage = imagePath
}

export function setModelStatus(type, status) {
  chatStore.modelStatus[type] = status
}

export function setDetectionCount(count) {
  chatStore.detectionCount = count
}

export function clearMessages() {
  chatStore.messages = []
}

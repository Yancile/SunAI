<template>
  <div class="input-area">
    <div class="input-container">
      <div class="input-tools">
        <button class="tool-btn" @click="triggerFileUpload('image')" title="上传图片">
          <svg class="tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </button>
        <button class="tool-btn" @click="triggerFileUpload('video')" title="上传视频">
          <svg class="tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 10v6" />
            <path d="M16 10v6" />
            <rect x="2" y="6" width="20" height="12" rx="2" />
          </svg>
        </button>
        <button class="tool-btn camera-btn" :class="{ active: cameraActive }" @click="$emit('toggleCamera')"
          title="摄像头">
          <svg class="tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        </button>
      </div>
      <div class="input-wrapper">
        <input type="text" v-model="inputText" class="message-input" placeholder="输入你的问题"
          @keydown.enter="sendMessage" />
        <button class="send-btn" :disabled="!inputText.trim()" @click="sendMessage">
          <svg class="send-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
    </div>
    <input type="file" ref="imageInput" accept="image/*" class="hidden-input" @change="handleFileUpload" />
    <input type="file" ref="videoInput" accept="video/*" class="hidden-input" @change="handleFileUpload" />
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  cameraActive: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['send', 'upload', 'toggleCamera'])

const inputText = ref('')
const imageInput = ref(null)
const videoInput = ref(null)
const currentUploadType = ref('')

function triggerFileUpload(type) {
  currentUploadType.value = type
  if (type === 'image') {
    imageInput.value?.click()
  } else {
    videoInput.value?.click()
  }
}

function handleFileUpload(event) {
  const file = event.target.files?.[0]
  if (!file) return

  let uploadType = currentUploadType.value
  if (!uploadType) {
    if (file.type.startsWith('image/')) {
      uploadType = 'image'
    } else if (file.type.startsWith('video/')) {
      uploadType = 'video'
    }
  }

  emit('upload', {
    type: uploadType,
    file: file,
    url: URL.createObjectURL(file)
  })

  event.target.value = ''
  currentUploadType.value = ''
}

function sendMessage() {
  if (!inputText.value.trim()) return

  emit('send', inputText.value.trim())
  inputText.value = ''
}
</script>

<style scoped>
.input-area {
  padding: 12px 24px 20px;
  background: transparent;
}

.input-container {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 25px;
  padding: 16px 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.input-tools {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
  padding-left: 4px;
}

.tool-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 2px solid rgba(245, 166, 35, 0.3);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s;
}

.tool-icon {
  width: 18px;
  height: 18px;
  color: #666666;
}

.tool-btn:hover {
  border-color: #F5A623;
  background: rgba(245, 166, 35, 0.1);
}

.tool-btn:hover .tool-icon {
  color: #F5A623;
}

.camera-btn.active {
  background: #F5A623;
  border-color: #F5A623;
  animation: pulse-glow 2s ease-in-out infinite;
}

@keyframes pulse-glow {

  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(245, 166, 35, 0.4);
  }

  50% {
    box-shadow: 0 0 0 8px rgba(245, 166, 35, 0);
  }
}

.camera-btn.active .tool-icon {
  color: #FFFFFF;
}

.input-wrapper {
  display: flex;
  gap: 12px;
}

.message-input {
  flex: 1;
  padding: 14px 20px;
  background: rgba(245, 245, 245, 0.8);
  border: 1px solid rgba(200, 200, 200, 0.3);
  border-radius: 25px;
  color: #333333;
  font-size: 14px;
  outline: none;
  transition: all 0.3s;
}

.message-input::placeholder {
  color: #999999;
}

.message-input:focus {
  background: #FFFFFF;
  border-color: rgba(245, 166, 35, 0.4);
}

.send-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #F5A623;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(245, 166, 35, 0.3);
}

.send-icon {
  width: 18px;
  height: 18px;
  color: #FFFFFF;
}

.send-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(245, 166, 35, 0.4);
}

.send-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.send-btn:disabled {
  background: #CCCCCC;
  box-shadow: none;
  cursor: not-allowed;
}

.send-btn:disabled .send-icon {
  color: #999999;
}

.hidden-input {
  display: none;
}
</style>
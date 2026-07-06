<template>
  <div class="settings-page">
    <div class="settings-container">
      <div class="page-header">
        <span class="header-icon">⚙️</span>
        <h1>设置</h1>
        <span class="header-decoration">⚡</span>
      </div>

      <div class="settings-section">
        <div class="section-header">
          <span class="section-icon">🤖</span>
          <h2>AI 聊天设置</h2>
        </div>
        <div class="section-content">
          <div class="config-item">
            <label>DeepSeek API Key</label>
            <input type="password" :value="aiSettings.apiKey" @input="updateAISetting('apiKey', $event)" placeholder="输入您的 API Key" />
            <p class="config-hint">获取地址：https://platform.deepseek.com/</p>
          </div>
          <div class="config-item">
            <label>API 接口地址</label>
            <input type="text" :value="aiSettings.apiUrl" @input="updateAISetting('apiUrl', $event)" placeholder="API 接口地址" />
          </div>
          <div class="config-item">
            <label>模型名称</label>
            <select :value="aiSettings.modelName" @change="updateAISetting('modelName', $event)">
              <option value="deepseek-chat">deepseek-chat</option>
              <option value="deepseek-coder">deepseek-coder</option>
              <option value="deepseek-r1.5">deepseek-r1.5</option>
            </select>
          </div>
          <div class="config-item">
            <label>最大响应长度</label>
            <input type="number" :value="aiSettings.maxTokens" @input="updateAISetting('maxTokens', $event)" min="100" max="4096" />
            <p class="config-hint">控制AI回复的字数上限</p>
          </div>
          <div class="config-item">
            <label>温度参数</label>
            <input type="range" :value="aiSettings.temperature" @input="updateAISetting('temperature', $event)" min="0" max="2" step="0.1" />
            <span class="range-value">{{ aiSettings.temperature }}</span>
            <p class="config-hint">数值越高，回复越随机（0-2）</p>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <div class="section-header">
          <span class="section-icon">🔍</span>
          <h2>检测设置</h2>
        </div>
        <div class="section-content">
          <div class="config-item">
            <label>物体检测置信度阈值</label>
            <input type="range" :value="detectionSettings.objectThreshold" @input="updateDetectionSetting('objectThreshold', $event)" min="0.1" max="0.9" step="0.05" />
            <span class="range-value">{{ (detectionSettings.objectThreshold * 100).toFixed(0) }}%</span>
            <p class="config-hint">低于此值的检测结果将被忽略</p>
          </div>
          <div class="config-item">
            <label>人脸检测置信度阈值</label>
            <input type="range" :value="detectionSettings.faceThreshold" @input="updateDetectionSetting('faceThreshold', $event)" min="0.1" max="0.9" step="0.05" />
            <span class="range-value">{{ (detectionSettings.faceThreshold * 100).toFixed(0) }}%</span>
            <p class="config-hint">低于此值的人脸将不被识别</p>
          </div>
          <div class="config-item">
            <label>最大检测数量</label>
            <input type="number" :value="detectionSettings.maxObjects" @input="updateDetectionSetting('maxObjects', $event)" min="1" max="50" />
            <p class="config-hint">单次检测最多识别的物体数量</p>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <div class="section-header">
          <span class="section-icon">📹</span>
          <h2>摄像头设置</h2>
        </div>
        <div class="section-content">
          <div class="config-item">
            <label>视频分辨率</label>
            <select :value="cameraSettings.resolution" @change="updateCameraSetting('resolution', $event)">
              <option value="low">低分辨率 (320×240)</option>
              <option value="medium">中分辨率 (640×480)</option>
              <option value="high">高分辨率 (1280×720)</option>
            </select>
          </div>
          <div class="config-item">
            <label>检测间隔</label>
            <input type="number" :value="cameraSettings.detectionInterval" @input="updateCameraSetting('detectionInterval', $event)" min="100" max="2000" />
            <span class="unit">毫秒</span>
            <p class="config-hint">视频帧检测的间隔时间</p>
          </div>
          <div class="config-item">
            <label>摄像头方向</label>
            <select :value="cameraSettings.facingMode" @change="updateCameraSetting('facingMode', $event)">
              <option value="user">前置摄像头</option>
              <option value="environment">后置摄像头</option>
            </select>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <div class="section-header">
          <span class="section-icon">🎨</span>
          <h2>外观设置</h2>
        </div>
        <div class="section-content">
          <div class="config-item">
            <span class="picker-label">主题色</span>
            <div class="color-options">
              <button v-for="color in themeColors" :key="color.value" class="color-option"
                :class="{ active: appearanceSettings.themeColor === color.value }" :style="{ backgroundColor: color.value }"
                @click="changeTheme(color.value)" :title="color.label"></button>
            </div>
          </div>
          <div class="color-preview">
            <div class="preview-box" :style="{ borderColor: appearanceSettings.themeColor }">
              <div class="preview-btn" :style="{ backgroundColor: appearanceSettings.themeColor }"></div>
              <div class="preview-text" :style="{ color: appearanceSettings.themeColor }">预览</div>
            </div>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <div class="section-header">
          <span class="section-icon">💾</span>
          <h2>数据管理</h2>
        </div>
        <div class="section-content">
          <button class="action-btn danger" @click="clearAllData">
            <span class="btn-icon">🗑️</span>
            <span>清除所有对话记录</span>
          </button>
          <p class="action-hint">此操作将删除所有历史对话，无法恢复</p>
          <button class="action-btn" @click="clearModelCache">
            <span class="btn-icon">🧹</span>
            <span>清除模型缓存</span>
          </button>
          <p class="action-hint">下次使用时将重新下载模型</p>
        </div>
      </div>

      <div class="settings-section">
        <div class="section-header">
          <span class="section-icon">📊</span>
          <h2>模型状态</h2>
        </div>
        <div class="section-content">
          <div class="model-list">
            <div class="model-item">
              <span class="model-icon">📝</span>
              <div class="model-info">
                <span class="model-name">文本模型 (DeepSeek)</span>
                <span class="model-status" :class="getModelStatusClass('text')">{{ chatStore.modelStatus.text }}</span>
              </div>
            </div>
            <div class="model-item">
              <span class="model-icon">🖼️</span>
              <div class="model-info">
                <span class="model-name">图片模型 (MobileNet)</span>
                <span class="model-status" :class="getModelStatusClass('image')">{{ chatStore.modelStatus.image }}</span>
              </div>
            </div>
            <div class="model-item">
              <span class="model-icon">🎬</span>
              <div class="model-info">
                <span class="model-name">视频模型 (COCO-SSD)</span>
                <span class="model-status" :class="getModelStatusClass('video')">{{ chatStore.modelStatus.video }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <div class="section-header">
          <span class="section-icon">ℹ️</span>
          <h2>关于</h2>
        </div>
        <div class="section-content">
          <div class="about-info">
            <div class="about-row">
              <span class="about-label">版本</span>
              <span class="about-value">1.0.0</span>
            </div>
            <div class="about-row">
              <span class="about-label">技术栈</span>
              <span class="about-value">Vue 3 + Vite + TensorFlow.js</span>
            </div>
            <div class="about-row">
              <span class="about-label">AI模型</span>
              <span class="about-value">DeepSeek、MobileNet、COCO-SSD</span>
            </div>
            <div class="about-row">
              <span class="about-label">开发团队</span>
              <span class="about-value">Sunny AI Team</span>
            </div>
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
import { ref, reactive, onMounted } from 'vue'
import { chatStore, setThemeColor } from '../stores/chatStore'
import { useSessionStore } from '../stores/sessionStore'
import { dispose as disposeImageModel } from '../models/imageModel'
import { dispose as disposeVideoModel } from '../models/videoModel'

const sessionStore = useSessionStore()

const themeColors = [
  { value: '#4A90E2', label: '晴空蓝' },
  { value: '#F5A623', label: '阳光黄' },
  { value: '#7ED321', label: '青草绿' },
  { value: '#FF6B9D', label: '樱花粉' },
  { value: '#C084FC', label: '薰衣草紫' },
  { value: '#4FD1C5', label: '薄荷绿' }
]

const aiSettings = reactive({
  apiKey: '',
  apiUrl: 'https://api.deepseek.com/v1/chat/completions',
  modelName: 'deepseek-chat',
  maxTokens: 2048,
  temperature: 0.7
})

const detectionSettings = reactive({
  objectThreshold: 0.5,
  faceThreshold: 0.5,
  maxObjects: 10
})

const cameraSettings = reactive({
  resolution: 'medium',
  detectionInterval: 500,
  facingMode: 'user'
})

const appearanceSettings = reactive({
  themeColor: '#4A90E2'
})

function loadSettings() {
  const savedAi = localStorage.getItem('sunai_ai_settings')
  if (savedAi) {
    Object.assign(aiSettings, JSON.parse(savedAi))
  }

  const savedDetection = localStorage.getItem('sunai_detection_settings')
  if (savedDetection) {
    Object.assign(detectionSettings, JSON.parse(savedDetection))
  }

  const savedCamera = localStorage.getItem('sunai_camera_settings')
  if (savedCamera) {
    Object.assign(cameraSettings, JSON.parse(savedCamera))
  }

  const savedAppearance = localStorage.getItem('sunai_appearance_settings')
  if (savedAppearance) {
    Object.assign(appearanceSettings, JSON.parse(savedAppearance))
  }
}

function saveAISettings() {
  localStorage.setItem('sunai_ai_settings', JSON.stringify(aiSettings))
}

function saveDetectionSettings() {
  localStorage.setItem('sunai_detection_settings', JSON.stringify(detectionSettings))
}

function saveCameraSettings() {
  localStorage.setItem('sunai_camera_settings', JSON.stringify(cameraSettings))
}

function saveAppearanceSettings() {
  localStorage.setItem('sunai_appearance_settings', JSON.stringify(appearanceSettings))
}

function updateAISetting(key, event) {
  const value = event.target.value
  aiSettings[key] = key === 'maxTokens' || key === 'temperature' ? parseFloat(value) : value
  saveAISettings()
}

function updateDetectionSetting(key, event) {
  const value = event.target.value
  detectionSettings[key] = key === 'maxObjects' ? parseInt(value) : parseFloat(value)
  saveDetectionSettings()
}

function updateCameraSetting(key, event) {
  const value = event.target.value
  cameraSettings[key] = key === 'detectionInterval' ? parseInt(value) : value
  saveCameraSettings()
}

function changeTheme(color) {
  appearanceSettings.themeColor = color
  setThemeColor(color)
  document.documentElement.style.setProperty('--theme-color', color)
  saveAppearanceSettings()
}

function clearAllData() {
  if (confirm('确定要清除所有对话记录吗？此操作无法恢复。')) {
    sessionStore.clearAllSessions()
    alert('所有数据已清除')
  }
}

function clearModelCache() {
  if (confirm('确定要清除模型缓存吗？下次使用时将重新下载模型。')) {
    disposeImageModel()
    disposeVideoModel()
    chatStore.modelStatus = {
      text: '未加载',
      image: '未加载',
      video: '未加载'
    }
    localStorage.removeItem('tfjs_models')
    alert('模型缓存已清除')
  }
}

function getModelStatusClass(type) {
  const status = chatStore.modelStatus[type]
  if (status === '已加载') return 'loaded'
  if (status === '加载中') return 'loading'
  return 'unloaded'
}

onMounted(() => {
  loadSettings()
})
</script>

<style scoped>
.settings-page {
  min-height: 100vh;
  padding: 24px;
  position: relative;
}

.settings-page::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.5);
  pointer-events: none;
  z-index: 0;
}

.settings-container {
  position: relative;
  z-index: 1;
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
  animation: bolt-flash 1.5s ease-in-out infinite;
}

@keyframes bolt-flash {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

.settings-section {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.08);
  overflow: hidden;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.section-icon {
  font-size: 20px;
}

.settings-section h2 {
  font-size: 17px;
  color: #333333;
  margin: 0;
  padding-bottom: 10px;
  border-bottom: 2px solid #E8F4FD;
  flex: 1;
}

.config-item {
  margin-bottom: 20px;
}

.config-item:last-child {
  margin-bottom: 0;
}

.config-item label {
  display: block;
  color: #333333;
  font-size: 14px;
  margin-bottom: 8px;
  font-weight: 500;
}

.config-item input[type="password"],
.config-item input[type="text"],
.config-item input[type="number"],
.config-item select {
  width: 100%;
  padding: 12px 14px;
  background: #F8FBFF;
  border: 2px solid #E8F4FD;
  border-radius: 10px;
  color: #333333;
  font-size: 14px;
  outline: none;
  transition: all 0.3s;
  box-sizing: border-box;
}

.config-item input:focus,
.config-item select:focus {
  border-color: #4A90E2;
  background: #FFFFFF;
  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
}

.config-item input::placeholder {
  color: #999999;
}

.config-item input[type="range"] {
  width: calc(100% - 60px);
  height: 6px;
  -webkit-appearance: none;
  appearance: none;
  background: #E8F4FD;
  border-radius: 3px;
  outline: none;
  vertical-align: middle;
}

.config-item input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  background: #4A90E2;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(74, 144, 226, 0.3);
  transition: transform 0.2s;
}

.config-item input[type="range"]::-webkit-slider-thumb:hover {
  transform: scale(1.1);
}

.range-value {
  display: inline-block;
  width: 50px;
  text-align: right;
  color: #4A90E2;
  font-weight: 600;
  font-size: 14px;
  margin-left: 8px;
}

.unit {
  color: #666666;
  font-size: 13px;
  margin-left: 8px;
}

.config-hint {
  margin: 4px 0 0 0;
  font-size: 12px;
  color: #999999;
  line-height: 1.4;
}

.picker-label {
  display: block;
  color: #333333;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 12px;
}

.color-options {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.color-option {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 3px solid transparent;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: relative;
}

.color-option:hover {
  transform: scale(1.1);
}

.color-option.active {
  border-color: #333333;
  box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.2);
}

.color-option.active::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
  font-size: 14px;
  font-weight: bold;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.color-preview {
  display: flex;
  justify-content: center;
  margin-top: 16px;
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

.action-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 14px 16px;
  background: #F5F9FF;
  border: 2px solid #E8F4FD;
  border-radius: 12px;
  color: #333333;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  margin-bottom: 8px;
}

.action-btn:hover {
  background: #E8F4FD;
  border-color: #4A90E2;
}

.action-btn.danger {
  background: rgba(255, 107, 107, 0.08);
  border-color: rgba(255, 107, 107, 0.2);
  color: #FF6B6B;
}

.action-btn.danger:hover {
  background: rgba(255, 107, 107, 0.15);
  border-color: #FF6B6B;
}

.btn-icon {
  font-size: 18px;
}

.action-hint {
  margin: 0 0 16px 0;
  font-size: 12px;
  color: #999999;
  padding-left: 34px;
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
  background: #F8FBFF;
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
  font-weight: 500;
}

.model-status {
  display: inline-block;
  font-size: 12px;
  margin-top: 4px;
  padding: 2px 8px;
  border-radius: 10px;
}

.model-status.loaded {
  color: #7ED321;
  background: rgba(126, 211, 33, 0.1);
}

.model-status.loading {
  color: #F5A623;
  background: rgba(245, 166, 35, 0.1);
  animation: status-pulse 1s infinite;
}

.model-status.unloaded {
  color: #999999;
  background: rgba(153, 153, 153, 0.1);
}

@keyframes status-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

.about-info {
  background: #F8FBFF;
  border-radius: 12px;
  padding: 16px;
}

.about-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #E8F4FD;
}

.about-row:last-child {
  border-bottom: none;
}

.about-label {
  color: #666666;
  font-size: 14px;
}

.about-value {
  color: #333333;
  font-size: 14px;
  font-weight: 500;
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
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(15deg); }
}

@keyframes cloud-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

@keyframes rainbow-shine {
  0%, 100% { opacity: 0.7; }
  50% { opacity: 1; }
}
</style>
<template>
  <div class="efficiency-page">
    <div class="efficiency-container">
      <div class="page-header">
        <span class="header-icon">🛠️</span>
        <h1>效率与工具</h1>
      </div>

      <div class="tools-grid">
        <div class="tool-card" @click="openTool('timer')">
          <div class="tool-icon">⏱️</div>
          <h3>计时器</h3>
          <p>专注学习，合理规划时间</p>
        </div>

        <div class="tool-card" @click="openTool('notebook')">
          <div class="tool-icon">📝</div>
          <h3>学习笔记</h3>
          <p>记录知识点，方便复习</p>
        </div>

        <div class="tool-card" @click="openTool('flashcard')">
          <div class="tool-icon">🃏</div>
          <h3>记忆卡片</h3>
          <p>利用记忆曲线，高效记忆</p>
        </div>

        <div class="tool-card" @click="openTool('calculator')">
          <div class="tool-icon">🧮</div>
          <h3>计算器</h3>
          <p>快速计算，辅助学习</p>
        </div>

        <div class="tool-card" @click="openTool('translator')">
          <div class="tool-icon">🌐</div>
          <h3>翻译工具</h3>
          <p>多语言翻译，理解更轻松</p>
        </div>

        <div class="tool-card" @click="openTool('todo')">
          <div class="tool-icon">✅</div>
          <h3>待办事项</h3>
          <p>管理任务，提高效率</p>
        </div>
      </div>

      <div v-if="selectedTool" class="tool-panel">
        <div class="tool-panel-header">
          <span>{{ getToolIcon(selectedTool) }}</span>
          <span>{{ getToolName(selectedTool) }}</span>
          <button class="close-btn" @click="selectedTool = null">✕</button>
        </div>
        <div class="tool-panel-content">
          <div v-if="selectedTool === 'timer'" class="timer-tool">
            <div class="timer-display">{{ timerDisplay }}</div>
            <div class="timer-controls">
              <button @click="toggleTimer">{{ isTimerRunning ? '暂停' : '开始' }}</button>
              <button @click="resetTimer">重置</button>
            </div>
          </div>
          <div v-else-if="selectedTool === 'notebook'" class="notebook-tool">
            <textarea v-model="noteContent" placeholder="在这里记录你的学习笔记..." class="note-textarea"></textarea>
            <button @click="saveNote">保存笔记</button>
          </div>
          <div v-else>
            <div class="tool-placeholder">
              <span class="placeholder-icon">{{ getToolIcon(selectedTool) }}</span>
              <p>{{ getToolName(selectedTool) }}功能正在开发中...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'

const selectedTool = ref(null)
const noteContent = ref('')
const isTimerRunning = ref(false)
const timerSeconds = ref(0)
let timerInterval = null

const timerDisplay = computed(() => {
  const hours = Math.floor(timerSeconds.value / 3600)
  const minutes = Math.floor((timerSeconds.value % 3600) / 60)
  const seconds = timerSeconds.value % 60
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
})

function openTool(tool) {
  selectedTool.value = tool
}

function getToolIcon(tool) {
  const icons = {
    timer: '⏱️',
    notebook: '📝',
    flashcard: '🃏',
    calculator: '🧮',
    translator: '🌐',
    todo: '✅'
  }
  return icons[tool] || '🔧'
}

function getToolName(tool) {
  const names = {
    timer: '计时器',
    notebook: '学习笔记',
    flashcard: '记忆卡片',
    calculator: '计算器',
    translator: '翻译工具',
    todo: '待办事项'
  }
  return names[tool] || '工具'
}

function toggleTimer() {
  isTimerRunning.value = !isTimerRunning.value
  if (isTimerRunning.value) {
    timerInterval = setInterval(() => {
      timerSeconds.value++
    }, 1000)
  } else {
    clearInterval(timerInterval)
  }
}

function resetTimer() {
  isTimerRunning.value = false
  clearInterval(timerInterval)
  timerSeconds.value = 0
}

function saveNote() {
  if (noteContent.value.trim()) {
    localStorage.setItem('learningNote', noteContent.value)
    alert('笔记已保存！')
  }
}

onUnmounted(() => {
  clearInterval(timerInterval)
})
</script>

<style scoped>
.efficiency-page {
  min-height: 100vh;
  padding: 24px;
}

.efficiency-container {
  max-width: 80%;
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

.efficiency-container h1 {
  font-size: 28px;
  color: #333333;
  margin: 0;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.tool-card {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.08);
  text-align: center;
}

.tool-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(74, 144, 226, 0.15);
}

.tool-icon {
  font-size: 40px;
  margin-bottom: 12px;
}

.tool-card h3 {
  margin: 0 0 8px 0;
  color: #333333;
}

.tool-card p {
  margin: 0;
  color: #666666;
  font-size: 14px;
}

.tool-panel {
  margin-top: 32px;
  background: #FFFFFF;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.08);
  overflow: hidden;
}

.tool-panel-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 24px;
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
  color: #FFFFFF;
}

.tool-panel-header span {
  font-size: 18px;
  font-weight: 500;
}

.close-btn {
  margin-left: auto;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: #FFFFFF;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 14px;
}

.tool-panel-content {
  padding: 24px;
}

.timer-tool {
  text-align: center;
}

.timer-display {
  font-size: 48px;
  font-weight: bold;
  color: #333333;
  margin-bottom: 24px;
  font-family: 'Courier New', monospace;
}

.timer-controls {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.timer-controls button {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
}

.timer-controls button:first-child {
  background: #4A90E2;
  color: #FFFFFF;
}

.timer-controls button:last-child {
  background: #E8F4FD;
  color: #4A90E2;
}

.note-textarea {
  width: 100%;
  height: 200px;
  padding: 16px;
  border: 2px solid #E8F4FD;
  border-radius: 12px;
  resize: vertical;
  font-size: 14px;
  line-height: 1.6;
}

.note-textarea:focus {
  outline: none;
  border-color: #4A90E2;
}

.notebook-tool button {
  margin-top: 16px;
  padding: 12px 24px;
  background: #4A90E2;
  color: #FFFFFF;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}

.tool-placeholder {
  text-align: center;
  padding: 40px;
}

.placeholder-icon {
  font-size: 48px;
  display: block;
  margin-bottom: 16px;
}

.tool-placeholder p {
  color: #666666;
  font-size: 16px;
}
</style>
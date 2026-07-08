<template>
  <div class="efficiency-page">
    <div class="efficiency-container">
      <div class="page-header">
        <span class="header-icon">🛠️</span>
        <h1>效率与工具</h1>
      </div>

      <div class="tools-grid">
        <div v-for="tool in tools" :key="tool.name" class="tool-card" @click="navigateTo(tool.path)">
          <div class="tool-icon">{{ tool.icon }}</div>
          <h3>{{ tool.label }}</h3>
          <p>{{ tool.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const tools = [
  { name: 'todo', path: '/efficiency/todo', label: '待办事项', icon: '✅', description: '管理日常任务，提高效率' },
  { name: 'goals', path: '/efficiency/goals', label: '长期目标', icon: '🎯', description: '设定目标，追踪进度' },
  { name: 'memo', path: '/efficiency/memo', label: '备忘录', icon: '📋', description: '快速记录，随时查看' },
  { name: 'schedule', path: '/efficiency/schedule', label: '日程管理', icon: '📅', description: '安排日程，合理规划' },
  { name: 'diary', path: '/efficiency/diary', label: '日记', icon: '📔', description: '记录生活，回顾成长' },
  { name: 'notes', path: '/efficiency/notes', label: '笔记本', icon: '📒', description: '整理笔记，知识管理' },
  { name: 'bookmarks', path: '/efficiency/bookmarks', label: '网站导航', icon: '🔗', description: '收藏网址，便捷访问' },
  { name: 'pomodoro', path: '/efficiency/pomodoro', label: '番茄钟', icon: '🍅', description: '专注工作，劳逸结合' }
]

function navigateTo(path) {
  router.push(path)
}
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
  grid-template-columns: repeat(4, 1fr);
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
</style>
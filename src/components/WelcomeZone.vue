<template>
  <div class="welcome-zone">
    <div class="welcome-header">
      <h2>👋 欢迎使用智能学习伙伴</h2>
      <p>我可以帮你解答问题、识别图片、分析视频，快来试试吧！</p>
    </div>
    <div class="quick-actions">
      <button 
        v-for="action in quickActions" 
        :key="action.label"
        class="quick-btn"
        @click="$emit('action', action)"
      >
        <span class="btn-icon">{{ action.icon }}</span>
        <span class="btn-text">{{ action.label }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
defineEmits(['action'])

const quickActions = [
  { icon: '📚', label: '什么是机器学习？', type: 'text', content: '什么是机器学习？' },
  { icon: '🔍', label: '识别图片中的物体', type: 'image' },
  { icon: '🎬', label: '分析视频内容', type: 'video' },
  { icon: '📹', label: '开启摄像头监测', type: 'camera' },
  { icon: '📝', label: '生成复习计划', type: 'text', content: '帮我生成一个学习复习计划' }
]
</script>

<style scoped>
.welcome-zone {
  padding: 32px;
  text-align: center;
}

.welcome-header h2 {
  font-size: 24px;
  color: #f8fafc;
  margin-bottom: 8px;
}

.welcome-header p {
  color: #94a3b8;
  font-size: 14px;
}

.quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin-top: 24px;
}

.quick-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  background: #334155;
  border: none;
  border-radius: 12px;
  color: #f8fafc;
  cursor: pointer;
  transition: all 0.3s;
}

.quick-btn:hover {
  background: #475569;
  transform: translateY(-2px);
}

.btn-icon {
  font-size: 18px;
}

.btn-text {
  font-size: 14px;
}
</style>

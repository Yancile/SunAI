<template>
  <div class="guess-section">
    <span class="guess-label">💡 猜你想问：</span>
    <div class="guess-tags">
      <button v-for="tag in guessTags" :key="tag.label" class="guess-tag" @click="$emit('action', tag)">
        <span class="tag-icon">{{ tag.icon }}</span>
        <span class="tag-text">{{ tag.label }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
defineEmits(['action'])

const guessTags = [
  { icon: '🔍', label: '图片识别', type: 'image' },
  { icon: '🎬', label: '视频分析', type: 'video' },
  { icon: '📹', label: '扫描', type: 'camera' },
  { icon: '🤖', label: '什么是机器学习', type: 'text', content: '什么是机器学习？' }
]
</script>

<style scoped>
.guess-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 0 24px 20px;
}

.guess-label {
  font-size: 14px;
  color: #666666;
}

.guess-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}

.guess-tag {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.9);
  border: 2px solid rgba(245, 166, 35, 0.4);
  border-radius: 20px;
  color: #555555;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 13px;
}

.guess-tag:hover {
  background: rgba(245, 166, 35, 0.15);
  border-color: #F5A623;
  transform: translateY(-1px);
}

.tag-icon {
  font-size: 14px;
}

.tag-text {
  font-weight: 500;
}
</style>
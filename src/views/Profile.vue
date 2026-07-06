<template>
  <div class="profile-page">
    <div class="profile-container">
      <div class="profile-header">
        <div class="avatar">
          <span class="avatar-icon">👤</span>
          <div class="avatar-ring"></div>
        </div>
        <div class="user-info">
          <h1>学习伙伴用户</h1>
          <p>智能学习助手使用者</p>
          <div class="user-badge">☀️ 活跃用户</div>
        </div>
      </div>

      <div class="stats-section">
        <div class="stat-card">
          <span class="stat-icon">💬</span>
          <span class="stat-value">{{ stats.messages }}</span>
          <span class="stat-label">对话次数</span>
        </div>
        <div class="stat-card">
          <span class="stat-icon">🖼️</span>
          <span class="stat-value">{{ stats.images }}</span>
          <span class="stat-label">图片识别</span>
        </div>
        <div class="stat-card">
          <span class="stat-icon">🎬</span>
          <span class="stat-value">{{ stats.videos }}</span>
          <span class="stat-label">视频分析</span>
        </div>
        <div class="stat-card">
          <span class="stat-icon">📋</span>
          <span class="stat-value">{{ stats.reports }}</span>
          <span class="stat-label">学习报告</span>
        </div>
      </div>

      <div class="menu-section">
        <h2>功能菜单</h2>
        <div class="menu-list">
          <button class="menu-item">
            <span class="menu-icon">📚</span>
            <span class="menu-text">我的学习记录</span>
            <span class="menu-arrow">›</span>
          </button>
          <button class="menu-item">
            <span class="menu-icon">⭐</span>
            <span class="menu-text">收藏的内容</span>
            <span class="menu-arrow">›</span>
          </button>
          <button class="menu-item">
            <span class="menu-icon">🔔</span>
            <span class="menu-text">学习提醒</span>
            <span class="menu-arrow">›</span>
          </button>
          <button class="menu-item">
            <span class="menu-icon">📊</span>
            <span class="menu-text">学习统计</span>
            <span class="menu-arrow">›</span>
          </button>
        </div>
      </div>

      <div class="menu-section">
        <h2>系统设置</h2>
        <div class="menu-list">
          <button class="menu-item" @click="$router.push('/settings')">
            <span class="menu-icon">⚙️</span>
            <span class="menu-text">系统设置</span>
            <span class="menu-arrow">›</span>
          </button>
          <button class="menu-item">
            <span class="menu-icon">ℹ️</span>
            <span class="menu-text">关于我们</span>
            <span class="menu-arrow">›</span>
          </button>
          <button class="menu-item danger">
            <span class="menu-icon">🚪</span>
            <span class="menu-text">退出登录</span>
            <span class="menu-arrow">›</span>
          </button>
        </div>
      </div>

      <div class="tips-section">
        <div class="tips-header">
          <span class="tips-icon">💡</span>
          <h2>学习小贴士</h2>
          <span class="tips-decoration">☁️</span>
        </div>
        <div class="tips-content">
          <div class="tip-item">
            <span class="tip-number">1</span>
            <p>合理安排学习时间，每天进步一点点</p>
          </div>
          <div class="tip-item">
            <span class="tip-number">2</span>
            <p>使用摄像头监测功能可以识别身边的物体，边学边玩</p>
          </div>
          <div class="tip-item">
            <span class="tip-number">3</span>
            <p>视频分析后生成学习报告，让学习更有针对性</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const stats = reactive({
  messages: 42,
  images: 18,
  videos: 5,
  reports: 3
})
</script>

<style scoped>
.profile-page {
  min-height: 100vh;
  padding: 24px;
  position: relative;
}

.profile-page::before {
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

.profile-container {
  position: relative;
  z-index: 1;
}

.profile-container {
  max-width: 600px;
  margin: 0 auto;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px;
  background: linear-gradient(135deg, #4A90E2 0%, #6BA3E0 100%);
  border-radius: 20px;
  margin-bottom: 24px;
  box-shadow: 0 8px 25px rgba(74, 144, 226, 0.25);
  position: relative;
  overflow: hidden;
}

.profile-header::before {
  content: '';
  position: absolute;
  top: -30%;
  right: -10%;
  width: 120px;
  height: 120px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 50%;
  filter: blur(20px);
}

.profile-header::after {
  content: '☀️';
  position: absolute;
  top: 10px;
  right: 20px;
  font-size: 40px;
  opacity: 0.3;
}

.avatar {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
}

.avatar-ring {
  position: absolute;
  top: -4px;
  left: -4px;
  right: -4px;
  bottom: -4px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.4);
  animation: avatar-pulse 3s ease-in-out infinite;
}

@keyframes avatar-pulse {

  0%,
  100% {
    transform: scale(1);
    opacity: 0.6;
  }

  50% {
    transform: scale(1.05);
    opacity: 0.3;
  }
}

.avatar-icon {
  font-size: 44px;
}

.user-info {
  flex: 1;
  position: relative;
  z-index: 1;
}

.user-info h1 {
  margin: 0;
  font-size: 24px;
  color: #fff;
}

.user-info p {
  margin: 4px 0 10px 0;
  color: rgba(255, 255, 255, 0.8);
}

.user-badge {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  font-size: 12px;
  color: #fff;
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.stat-card {
  background: #FFFFFF;
  padding: 20px;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(74, 144, 226, 0.15);
}

.stat-icon {
  font-size: 24px;
  display: block;
  margin-bottom: 8px;
}

.stat-value {
  display: block;
  font-size: 24px;
  font-weight: bold;
  color: #4A90E2;
}

.stat-label {
  display: block;
  font-size: 12px;
  color: #666666;
  margin-top: 4px;
}

.menu-section {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.08);
}

.menu-section h2 {
  font-size: 16px;
  color: #333333;
  margin: 0 0 16px 0;
  padding-bottom: 10px;
  border-bottom: 2px solid #E8F4FD;
}

.menu-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 12px;
  background: transparent;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s;
  width: 100%;
  text-align: left;
}

.menu-item:hover {
  background: #F5F9FF;
}

.menu-item.danger:hover {
  background: rgba(255, 107, 107, 0.08);
}

.menu-item.danger .menu-text {
  color: #FF6B6B;
}

.menu-icon {
  font-size: 18px;
}

.menu-text {
  flex: 1;
  color: #333333;
  font-size: 14px;
}

.menu-arrow {
  color: #999999;
  font-size: 18px;
}

.tips-section {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.08);
}

.tips-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.tips-icon {
  font-size: 20px;
}

.tips-section h2 {
  font-size: 16px;
  color: #333333;
  margin: 0;
  flex: 1;
}

.tips-decoration {
  font-size: 18px;
  animation: cloud-float 4s ease-in-out infinite;
}

@keyframes cloud-float {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-3px);
  }
}

.tips-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tip-item {
  display: flex;
  gap: 12px;
  padding: 12px;
  background: #F5F9FF;
  border-radius: 10px;
}

.tip-number {
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, #4A90E2 0%, #6BA3E0 100%);
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  flex-shrink: 0;
}

.tip-item p {
  margin: 0;
  color: #666666;
  font-size: 14px;
  line-height: 1.5;
}
</style>

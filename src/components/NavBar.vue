<template>
  <nav class="navbar" :class="{ collapsed: isCollapsed }">
    <div class="navbar-top">
      <div class="logo">
        <span class="sun-icon">☀️</span>
        <span class="logo-text">智能学习助手Sunny</span>
      </div>
      <button class="collapse-btn" @click="toggleCollapse">
        <span class="collapse-icon">{{ isCollapsed ? '→' : '←' }}</span>
      </button>
    </div>

    <div class="new-chat-btn" @click="handleNewChat">
      <span class="new-chat-icon"> + </span>
      <span class="new-chat-text">开启新对话</span>
    </div>

    <div class="nav-divider"></div>

    <div class="navbar-center">
      <router-link v-for="item in navItems" :key="item.name" :to="item.path"
        :class="['nav-item', { active: $route.name === item.name }]">
        <span class="nav-icon">{{ item.icon }}</span>
        <span class="nav-text">{{ item.label }}</span>
      </router-link>
    </div>

    <div class="nav-divider"></div>

    <div class="history-section">
      <div class="history-header">
        <span class="history-icon">📋</span>
        <span class="history-title">历史记录</span>
      </div>
      <div class="history-list">
        <div v-for="session in sessionStore.sessions" :key="session.id"
          :class="['history-item', { active: session.id === sessionStore.currentSessionId }]"
          @mouseenter="hoveredSession = session.id" @mouseleave="hoveredSession = null"
          @click="handleLoadSession(session.id)">
          <div class="history-info">
            <span class="history-title-text">{{ session.title }}</span>
          </div>
          <button v-if="hoveredSession === session.id" class="delete-btn" @click.stop="handleDeleteSession(session.id)">
            <span>×</span>
          </button>
        </div>
        <div v-if="sessionStore.sessions.length === 0" class="empty-history">
          <span class="empty-icon">📭</span>
          <span class="empty-text">暂无历史记录</span>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSessionStore } from '../stores/sessionStore'

const router = useRouter()

const sessionStore = useSessionStore()

const isCollapsed = ref(false)
const hoveredSession = ref(null)

const navItems = [
  { name: 'manual', path: '/manual', label: '使用手册', icon: '📖' },
  { name: 'settings', path: '/settings', label: '设置', icon: '⚙️' },
  { name: 'profile', path: '/profile', label: '个人中心', icon: '👤' }
]

const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}

const handleNewChat = () => {
  sessionStore.createNewSession()
  if (router.currentRoute.value.path !== '/') {
    router.push('/')
  }
}

const handleLoadSession = (id) => {
  sessionStore.loadSession(id)
  if (router.currentRoute.value.path !== '/') {
    router.push('/')
  }
}

const handleDeleteSession = (id) => {
  if (confirm('确定删除此对话吗？')) {
    sessionStore.deleteSession(id)
  }
}

const handleClearAll = () => {
  if (confirm('确定删除所有历史对话吗？')) {
    sessionStore.clearAllSessions()
  }
}

onMounted(() => {
  sessionStore.loadFromStorage()
  if (sessionStore.sessions.length === 0) {
    sessionStore.createNewSession()
  }
})
</script>

<style scoped>
.navbar {
  display: flex;
  flex-direction: column;
  width: 240px;
  height: 100vh;
  background: url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=forest%20green%20leaves%20background%2C%20soft%20sunlight%20through%20foliage%2C%20mystical%20forest%20atmosphere%2C%20dark%20green%20gradient%2C%20watercolor%20art%2C%20vertical%20wallpaper&image_size=portrait_16_9') no-repeat center center;
  background-size: cover;
  backdrop-filter: blur(15px);
  box-shadow: 2px 0 20px rgba(0, 0, 0, 0.3);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  transition: width 0.3s ease;
  overflow: hidden;
}

.navbar::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(85, 168, 75, 0.65);
  pointer-events: none;
  z-index: 0;
}

.navbar>* {
  position: relative;
  z-index: 1;
}

.navbar.collapsed {
  width: 60px;
}

.navbar-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo {
  display: flex;
  align-items: center;
  flex: 1;
  overflow: hidden;
}

.sun-icon {
  font-size: 24px;
  flex-shrink: 0;
}

@keyframes float {

  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }

  50% {
    transform: translateY(-3px) rotate(5deg);
  }
}

.logo-text {
  font-size: 16px;
  font-weight: bold;
  color: #fff;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.navbar.collapsed .logo-text {
  display: none;
}

.collapse-btn {
  background: rgba(255, 255, 255, 0.50);
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  color: #fff;
}

.collapse-btn:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: scale(1.1);
}

.collapse-icon {
  font-size: 14px;
  font-weight: bold;
}

.new-chat-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 12px;
  padding: 12px 16px;
  background: linear-gradient(180deg,
      color-mix(in srgb, #E8F4FD 50%, transparent) -50%,
      color-mix(in srgb, #F5F9FF 50%, transparent) 50%);
  border: none;
  border-radius: 12px;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 12px rgba(245, 166, 35, 0.3);
}

.new-chat-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(245, 166, 35, 0.4);
}

.new-chat-icon {
  font-size: 18px;
}

.new-chat-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.navbar.collapsed .new-chat-btn {
  justify-content: center;
  padding: 12px;
}

.navbar.collapsed .new-chat-text {
  display: none;
}

.nav-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin: 0 12px;
}

.navbar-center {
  display: flex;
  flex-direction: column;
  padding: 12px 0;
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  color: #fff;
  text-decoration: none;
  transition: all 0.3s;
  white-space: nowrap;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.nav-item.active {
  background: rgba(255, 255, 255, 0.2);
}

.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 24px;
  background: #F5A623;
  border-radius: 0 2px 2px 0;
}

.nav-icon {
  font-size: 18px;
  flex-shrink: 0;
}

.nav-text {
  font-size: 14px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
}

.navbar.collapsed .nav-text {
  display: none;
}

.navbar.collapsed .nav-item {
  padding: 10px;
  justify-content: center;
}

.navbar.collapsed .nav-item.active::before {
  height: 36px;
}

.history-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.history-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

.history-icon {
  font-size: 14px;
}

.history-title {
  flex: 1;
  font-weight: 500;
}

.clear-all-btn {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  font-size: 14px;
  transition: color 0.3s;
}

.clear-all-btn:hover {
  color: #FF6B6B;
}

.navbar.collapsed .history-header {
  padding: 8px;
  justify-content: center;
}

.navbar.collapsed .history-title {
  display: none;
}

.navbar.collapsed .clear-all-btn {
  display: none;
}

.history-list {
  flex: 1;
  overflow-y: auto;
  padding: 0 8px;
}

.history-list::-webkit-scrollbar {
  width: 4px;
}

.history-list::-webkit-scrollbar-track {
  background: transparent;
}

.history-list::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2px;
}

.history-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  margin: 4px 0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.history-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.history-item.active {
  background: rgba(245, 166, 35, 0.25);
}

.history-info {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.history-title-text {
  display: block;
  font-size: 13px;
  color: #fff;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.history-time {
  display: block;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 2px;
}

.delete-btn {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 107, 107, 0.2);
  border: none;
  border-radius: 50%;
  color: #FF6B6B;
  cursor: pointer;
  transition: all 0.3s;
  opacity: 0;
  transform: translateX(5px);
}

.history-item:hover .delete-btn {
  opacity: 1;
  transform: translateX(0);
}

.delete-btn:hover {
  background: rgba(255, 107, 107, 0.4);
}

.delete-btn span {
  font-size: 16px;
  line-height: 1;
}

.navbar.collapsed .history-item {
  justify-content: center;
  padding: 10px;
}

.navbar.collapsed .history-info {
  display: none;
}

.navbar.collapsed .delete-btn {
  display: none;
}

.empty-history {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px 16px;
  color: rgba(255, 255, 255, 0.5);
}

.empty-icon {
  font-size: 24px;
  margin-bottom: 8px;
}

.empty-text {
  font-size: 12px;
}

.navbar.collapsed .empty-history {
  padding: 20px 8px;
}

.navbar.collapsed .empty-text {
  display: none;
}
</style>
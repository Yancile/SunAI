import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useSessionStore = defineStore('session', () => {
  const sessions = ref([])
  const currentSessionId = ref(null)
  const currentMessages = ref([])
  const isLoading = ref(false)

  const currentSession = computed(() => {
    return sessions.value.find(s => s.id === currentSessionId.value) || null
  })

  function generateSessionId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  function formatTime(timestamp) {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()

    if (diff < 3600000) {
      return `${Math.floor(diff / 60000)}分钟前`
    } else if (diff < 86400000) {
      return `${Math.floor(diff / 3600000)}小时前`
    } else {
      return `${date.getMonth() + 1}/${date.getDate()}`
    }
  }

  function generateTitle(messages) {
    const userMessage = messages.find(m => m.role === 'user')
    if (userMessage) {
      const text = userMessage.content || ''
      return text.length > 15 ? text.substring(0, 15) + '...' : text
    }
    return '新对话'
  }

  function loadFromStorage() {
    try {
      const sessionsData = localStorage.getItem('chat_sessions')
      if (sessionsData) {
        sessions.value = JSON.parse(sessionsData)
      }

      const currentId = localStorage.getItem('current_session_id')
      if (currentId) {
        currentSessionId.value = currentId
        loadSession(currentId)
      } else if (sessions.value.length > 0) {
        const latestSession = sessions.value[0]
        currentSessionId.value = latestSession.id
        loadSession(latestSession.id)
      }
    } catch (e) {
      console.error('加载会话数据失败:', e)
    }
  }

  function saveToStorage() {
    try {
      localStorage.setItem('chat_sessions', JSON.stringify(sessions.value))
      if (currentSessionId.value) {
        localStorage.setItem('current_session_id', currentSessionId.value)
      }
    } catch (e) {
      console.error('保存会话数据失败:', e)
    }
  }

  function saveCurrentSession() {
    if (!currentSessionId.value) return

    const sessionIndex = sessions.value.findIndex(s => s.id === currentSessionId.value)
    if (sessionIndex !== -1) {
      const session = sessions.value[sessionIndex]
      session.title = generateTitle(currentMessages.value)
      session.updateTime = Date.now()
      session.messageCount = currentMessages.value.length

      localStorage.setItem(`chat_session_${currentSessionId.value}`, JSON.stringify(currentMessages.value))

      sessions.value[sessionIndex] = { ...session }
      saveToStorage()
    }
  }

  function createNewSession() {
    const hasUserMessage = currentMessages.value.some(m => m.role === 'user')

    if (!hasUserMessage && sessions.value.length > 0 && currentSessionId.value) {
      currentMessages.value = []
      localStorage.setItem(`chat_session_${currentSessionId.value}`, JSON.stringify([]))
      const sessionIndex = sessions.value.findIndex(s => s.id === currentSessionId.value)
      if (sessionIndex !== -1) {
        sessions.value[sessionIndex].title = '新对话'
        sessions.value[sessionIndex].updateTime = Date.now()
        sessions.value[sessionIndex].messageCount = 0
      }
      saveToStorage()
      initWelcomeMessage()
      return sessions.value[sessionIndex]
    }

    saveCurrentSession()

    const newId = generateSessionId()
    const now = Date.now()

    const newSession = {
      id: newId,
      title: '新对话',
      createTime: now,
      updateTime: now,
      messageCount: 0
    }

    sessions.value.unshift(newSession)
    currentSessionId.value = newId
    currentMessages.value = []

    localStorage.setItem(`chat_session_${newId}`, JSON.stringify([]))
    saveToStorage()

    return newSession
  }

  function loadSession(id) {
    saveCurrentSession()

    currentSessionId.value = id
    isLoading.value = true

    try {
      const messagesData = localStorage.getItem(`chat_session_${id}`)
      currentMessages.value = messagesData ? JSON.parse(messagesData) : []

      const sessionIndex = sessions.value.findIndex(s => s.id === id)
      if (sessionIndex !== -1) {
        sessions.value[sessionIndex].updateTime = Date.now()
        saveToStorage()
      }
    } catch (e) {
      console.error('加载会话失败:', e)
      currentMessages.value = []
    } finally {
      isLoading.value = false
    }

    initWelcomeMessage()
  }

  function deleteSession(id) {
    if (id === currentSessionId.value) {
      if (sessions.value.length === 1) {
        createNewSession()
      } else {
        const newSession = sessions.value.find(s => s.id !== id)
        if (newSession) {
          loadSession(newSession.id)
        } else {
          createNewSession()
        }
      }
    }

    sessions.value = sessions.value.filter(s => s.id !== id)
    localStorage.removeItem(`chat_session_${id}`)
    saveToStorage()
  }

  function clearAllSessions() {
    sessions.value = []
    currentSessionId.value = null
    currentMessages.value = []

    localStorage.removeItem('chat_sessions')
    localStorage.removeItem('current_session_id')

    const keys = Object.keys(localStorage)
    keys.forEach(key => {
      if (key.startsWith('chat_session_')) {
        localStorage.removeItem(key)
      }
    })

    createNewSession()
  }

  function addMessage(message) {
    const msgWithId = {
      id: Date.now(),
      ...message
    }
    currentMessages.value.push(msgWithId)
    saveCurrentSession()
    return msgWithId
  }

  function initWelcomeMessage() {
    if (currentMessages.value.length === 0) {
      addMessage({
        role: 'assistant',
        type: 'text',
        content: '嗨，我是 Sunny！☀️\n\n你的专属智能学习搭子，图片识别、视频分析、日常问答我都行。随时叫我，我一直都在，快来试试吧！',
        animate: true
      })
    }
  }

  return {
    sessions,
    currentSessionId,
    currentMessages,
    isLoading,
    currentSession,
    formatTime,
    loadFromStorage,
    saveCurrentSession,
    createNewSession,
    loadSession,
    deleteSession,
    clearAllSessions,
    addMessage,
    initWelcomeMessage
  }
})
<template>
  <div class="message-list" ref="listRef">
    <div class="cloud-decoration cloud-1"></div>
    <div class="cloud-decoration cloud-2"></div>
    <div class="cloud-decoration cloud-3"></div>
    <TransitionGroup name="message">
      <MessageItem v-for="msg in messages" :key="msg.id" :message="msg"
        @generateReport="$emit('generateReport', $event)" @suggestion="$emit('suggestion', $event)" />
    </TransitionGroup>
    <div v-if="isTyping" class="typing-message">
      <MessageItem :message="{ role: 'assistant', type: 'text', isTyping: true }" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import MessageItem from './MessageItem.vue'

const props = defineProps({
  messages: {
    type: Array,
    default: () => []
  },
  isTyping: {
    type: Boolean,
    default: false
  }
})

defineEmits(['generateReport', 'suggestion'])

const listRef = ref(null)

watch(() => props.messages.length, async () => {
  await nextTick()
  if (listRef.value) {
    listRef.value.scrollTop = listRef.value.scrollHeight
  }
})
</script>

<style scoped>
.message-list {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  background: linear-gradient(180deg,
      color-mix(in srgb, #E8F4FD 50%, transparent) -50%,
      color-mix(in srgb, #F5F9FF 50%, transparent) 50%);
  position: relative;
}

.cloud-decoration {
  position: fixed;
  font-size: 60px;
  opacity: 0.05;
  pointer-events: none;
  z-index: 1;
}

.cloud-1 {
  top: 15%;
  left: 5%;
  animation: cloud-drift 20s linear infinite;
}

.cloud-2 {
  top: 35%;
  right: 10%;
  animation: cloud-drift 25s linear infinite reverse;
}

.cloud-3 {
  top: 60%;
  left: 15%;
  animation: cloud-drift 30s linear infinite;
}

@keyframes cloud-drift {
  0% {
    transform: translateX(0);
  }

  100% {
    transform: translateX(100px);
  }
}

.message-list::-webkit-scrollbar {
  width: 8px;
}

.message-list::-webkit-scrollbar-track {
  background: rgba(74, 144, 226, 0.1);
  border-radius: 4px;
}

.message-list::-webkit-scrollbar-thumb {
  background: rgba(74, 144, 226, 0.3);
  border-radius: 4px;
}

.message-list::-webkit-scrollbar-thumb:hover {
  background: rgba(74, 144, 226, 0.5);
}

.message-enter-active {
  transition: all 0.3s ease;
}

.message-leave-active {
  transition: all 0.2s ease;
}

.message-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.message-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>

<template>
  <div class="welcome-zone">
    <h2>嗨，我是 Sunny！<span class="sunny-icon">☀️</span></h2>
    <p>你的专属智能学习搭子，拍照解题、视频分析、日常问答我都行。随时叫我，我一直都在，快来试试吧！</p>
  </div>
</template>

<script setup>
</script>

<style scoped>
.welcome-zone {
  padding: 40px 24px;
  text-align: center;
}

.welcome-zone h2 {
  font-size: 28px;
  color: #de5100;
  margin-bottom: 12px;
  font-weight: bold;
}

.sunny-icon {
  font-size: 28px;
  animation: sun-wiggle 3s ease-in-out infinite;
}

@keyframes sun-wiggle {

  0%,
  100% {
    transform: rotate(0deg);
  }

  50% {
    transform: rotate(15deg);
  }
}

.welcome-zone p {
  color: #333333;
  font-size: 15px;
  line-height: 1.6;
}
</style>
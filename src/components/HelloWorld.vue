<template>
  <div class="detect-box">
    <h2>COCO-SSD 图片&视频物体检测</h2>

    <!-- 上传区域 -->
    <div class="upload-area">
      <div>
        <input type="file" accept="image/*" @change="handleUploadImg" />
        <span style="font-size:12px;color:#666">上传图片识别</span>
      </div>
      <div style="margin-top:8px">
        <input type="file" accept="video/*" @change="handleUploadVideo" />
        <span style="font-size:12px;color:#666">上传视频逐帧识别</span>
      </div>
    </div>

    <!-- 视频播放控制 -->
    <div class="video-controls" v-if="videoFileActive">
      <button @click="togglePlay">
        {{ isPlaying ? '⏸️ 暂停' : '▶️ 播放' }}
      </button>
      <button @click="closeVideo" style="margin-left:10px">关闭视频</button>
    </div>

    <!-- 画布与视频容器 -->
    <div class="canvas-container">
      <video ref="videoRef" playsinline muted style="display: none; width: 640px; height: 480px; border:1px solid #eee;"
        @timeupdate="onVideoFrame"></video>
      <canvas ref="canvasRef" width="640" height="480" style="border:1px solid #eee; background:#f9f9f9;"></canvas>
    </div>

    <!-- 识别结果 -->
    <div class="result-list" v-if="results.length">
      <h4>识别到的物体：</h4>
      <div v-for="(item, index) in results" :key="index" class="result-item">
        <span class="label">{{ translateClassName(item.class) }}</span>
        <span class="score">置信度：{{ (item.score * 100).toFixed(1) }}%</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as cocoSsd from '@tensorflow-models/coco-ssd'
import * as tf from '@tensorflow/tfjs'
import { translateClassName } from '../utils/translateUtils'

tf.setBackend('webgl')

let model = null
const videoRef = ref(null)
const canvasRef = ref(null)
let ctx = null

const videoFileActive = ref(false)
const isPlaying = ref(false)
const results = ref([])

// 加载模型
onMounted(async () => {
  model = await cocoSsd.load()
  ctx = canvasRef.value.getContext('2d')
})

// 上传图片识别
const handleUploadImg = async (e) => {
  const file = e.target.files[0]
  if (!file || !model) return
  closeVideo()
  results.value = []

  const img = new Image()
  img.src = URL.createObjectURL(file)
  await new Promise(resolve => img.onload = resolve)

  const scale = Math.min(canvasRef.value.width / img.width, canvasRef.value.height / img.height)
  const drawW = img.width * scale
  const drawH = img.height * scale
  const offsetX = (canvasRef.value.width - drawW) / 2
  const offsetY = (canvasRef.value.height - drawH) / 2

  ctx.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height)
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH)

  const predictions = await model.detect(img)
  const valid = predictions.filter(item => item.score > 0.5)
  drawPredictions(valid, offsetX, offsetY, scale)
  results.value = valid
}

// 上传本地视频
const handleUploadVideo = async (e) => {
  const file = e.target.files[0]
  if (!file || !model) return
  results.value = []
  ctx.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height)

  const url = URL.createObjectURL(file)
  videoRef.value.src = url
  videoRef.value.style.display = 'block'
  videoFileActive.value = true
}

// 播放暂停 通过视频标签的DOM对象进行操作  BOM
const togglePlay = () => {
  if (!videoRef.value) return
  if (videoRef.value.paused) {
    videoRef.value.play()
    isPlaying.value = true
  } else {
    videoRef.value.pause()
    isPlaying.value = false
  }
}

// 视频逐帧检测
const onVideoFrame = async () => {
  if (!model || !videoRef.value || !videoFileActive.value) return
  ctx.drawImage(videoRef.value, 0, 0, canvasRef.value.width, canvasRef.value.height)
  //AI计算的核心
  const res = await model.detect(videoRef.value)
  const valid = res.filter(item => item.score > 0.5)
  drawPredictions(valid)
  results.value = valid
}

// 关闭视频
const closeVideo = () => {
  if (videoRef.value) {
    videoRef.value.pause()
    videoRef.value.src = ''
    videoRef.value.style.display = 'none'
  }
  videoFileActive.value = false
  isPlaying.value = false
  results.value = []
  ctx.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height)
}

// 绘制识别框
const drawPredictions = (predictions, offsetX = 0, offsetY = 0, scale = 1) => {
  const colors = ['#FF3B30', '#FF9500', '#FFCC00', '#34C759', '#007AFF', '#5856D6']
  predictions.forEach((pred, idx) => {
    const color = colors[idx % colors.length]
    const [x, y, w, h] = pred.bbox
    const dx = x * scale + offsetX
    const dy = y * scale + offsetY
    const dw = w * scale
    const dh = h * scale

    ctx.strokeStyle = color
    ctx.lineWidth = 2
    ctx.strokeRect(dx, dy, dw, dh)

    const text = `${translateClassName(pred.class)} ${(pred.score * 100).toFixed(1)}%`
    ctx.fillStyle = color
    const tw = ctx.measureText(text).width
    ctx.fillRect(dx, dy - 20, tw + 10, 20)
    ctx.fillStyle = '#fff'
    ctx.font = '14px Arial'
    ctx.fillText(text, dx + 5, dy - 5)
  })
}

onUnmounted(() => {
  closeVideo()
  tf.disposeVariables()
})
</script>

<style scoped>
.detect-box {
  width: 700px;
  margin: 30px auto;
  text-align: center;
}

.video-controls {
  margin: 15px 0;
}

.video-controls button {
  padding: 8px 16px;
  background: #2563eb;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.upload-area {
  margin: 15px 0;
}

.canvas-container {
  position: relative;
  display: inline-block;
}

.result-list {
  margin-top: 15px;
  text-align: left;
}

.result-item {
  display: flex;
  justify-content: space-between;
  padding: 4px 8px;
  border-bottom: 1px solid #eee;
}

.label {
  font-weight: bold;
}

.score {
  color: #666;
}
</style>
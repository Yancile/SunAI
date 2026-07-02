import * as tf from '@tensorflow/tfjs'
import * as cocoSsd from '@tensorflow-models/coco-ssd'

let model = null
let isLoading = false
let detectionInterval = null

export async function loadModel() {
  if (model) return { success: true, model }
  if (isLoading) return { success: false, message: '模型正在加载中...' }

  isLoading = true
  try {
    await tf.ready()
    tf.setBackend('webgl')
    model = await cocoSsd.load()
    return { success: true, model }
  } catch (error) {
    console.error('COCO-SSD 加载失败:', error)
    return { success: false, message: 'COCO-SSD 模型加载失败: ' + error.message }
  } finally {
    isLoading = false
  }
}

export async function detectObjects(imageElement) {
  if (!model) {
    const loadResult = await loadModel()
    if (!loadResult.success) return loadResult
  }

  try {
    const predictions = await model.detect(imageElement)
    const valid = predictions.filter(p => p.score > 0.5)
    return {
      success: true,
      detections: valid
    }
  } catch (error) {
    console.error('物体检测失败:', error)
    return { success: false, message: '物体检测失败: ' + error.message }
  }
}

export function startVideoDetection(videoElement, callback, interval = 500) {
  stopVideoDetection()
  
  detectionInterval = setInterval(async () => {
    if (videoElement && !videoElement.paused && !videoElement.ended) {
      const result = await detectObjects(videoElement)
      if (result.success) {
        callback(result.detections)
      }
    }
  }, interval)
}

export function stopVideoDetection() {
  if (detectionInterval) {
    clearInterval(detectionInterval)
    detectionInterval = null
  }
}

export function getModelStatus() {
  return {
    loaded: !!model,
    loading: isLoading
  }
}

export function dispose() {
  stopVideoDetection()
  if (model) {
    model.dispose()
    model = null
  }
}

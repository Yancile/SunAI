import * as tf from '@tensorflow/tfjs'
import * as mobilenet from '@tensorflow-models/mobilenet'

let model = null
let isLoading = false

export async function loadModel() {
  if (model) return { success: true, model }
  if (isLoading) return { success: false, message: '模型正在加载中...' }

  isLoading = true
  try {
    await tf.ready()
    model = await mobilenet.load()
    return { success: true, model }
  } catch (error) {
    console.error('MobileNet 加载失败:', error)
    return { success: false, message: 'MobileNet 模型加载失败: ' + error.message }
  } finally {
    isLoading = false
  }
}

export async function classifyImage(imageElement) {
  if (!model) {
    const loadResult = await loadModel()
    if (!loadResult.success) return loadResult
  }

  try {
    const predictions = await model.classify(imageElement)
    return {
      success: true,
      predictions: predictions.slice(0, 5)
    }
  } catch (error) {
    console.error('图片分类失败:', error)
    return { success: false, message: '图片分类失败: ' + error.message }
  }
}

export function getModelStatus() {
  return {
    loaded: !!model,
    loading: isLoading
  }
}

export function dispose() {
  if (model) {
    model.dispose()
    model = null
  }
}

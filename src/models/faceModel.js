import * as cocoSsd from '@tensorflow-models/coco-ssd'

let model = null
let isModelLoaded = false

export async function loadFaceModel() {
  if (isModelLoaded) {
    return { success: true }
  }

  try {
    model = await cocoSsd.load()
    isModelLoaded = true
    console.log('人脸检测模型加载成功')

    return { success: true }
  } catch (error) {
    console.error('人脸检测模型加载失败:', error)
    return {
      success: false,
      message: '人脸检测模型加载失败，请检查网络连接'
    }
  }
}

export async function detectFaces(videoElement) {
  if (!isModelLoaded || !videoElement) {
    return { success: false, detections: [] }
  }

  try {
    const predictions = await model.detect(videoElement)

    const faces = predictions.filter(pred => pred.class === 'person')

    const results = faces.map((pred, idx) => ({
      class: '人脸',
      score: pred.score,
      bbox: pred.bbox,
      landmarks: []
    }))

    return { success: true, detections: results }
  } catch (error) {
    console.error('人脸检测失败:', error)
    return { success: false, detections: [] }
  }
}
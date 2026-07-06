import { translateClassName } from './translateUtils'

const COLORS = ['#FF3B30', '#FF9500', '#FFCC00', '#34C759', '#007AFF', '#5856D6', '#AF52DE', '#FF2D55']

export function drawDetections(ctx, detections, offsetX = 0, offsetY = 0, scale = 1) {
  detections.forEach((pred, idx) => {
    const color = COLORS[idx % COLORS.length]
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
    ctx.font = '14px Arial'
    const tw = ctx.measureText(text).width
    ctx.fillRect(dx, dy - 24, tw + 8, 20)
    ctx.fillStyle = '#fff'
    ctx.fillText(text, dx + 4, dy - 6)
  })
}

export function drawClassification(ctx, predictions, imageWidth, imageHeight) {
  ctx.font = 'bold 16px Arial'
  ctx.fillStyle = '#fff'
  
  predictions.forEach((pred, idx) => {
    const y = 30 + idx * 25
    ctx.fillText(`${idx + 1}. ${translateClassName(pred.className)} (${(pred.probability * 100).toFixed(1)}%)`, 10, y)
  })
}

export function clearCanvas(ctx, width, height) {
  ctx.clearRect(0, 0, width, height)
}

export function drawImageToCanvas(ctx, image, canvasWidth, canvasHeight) {
  const scale = Math.min(canvasWidth / image.width, canvasHeight / image.height)
  const drawW = image.width * scale
  const drawH = image.height * scale
  const offsetX = (canvasWidth - drawW) / 2
  const offsetY = (canvasHeight - drawH) / 2

  ctx.clearRect(0, 0, canvasWidth, canvasHeight)
  ctx.drawImage(image, offsetX, offsetY, drawW, drawH)

  return { offsetX, offsetY, scale }
}

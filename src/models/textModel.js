import axios from 'axios'

const API_KEY = import.meta.env.VITE_DEEPSEEK_API_KEY
const API_URL = import.meta.env.VITE_DEEPSEEK_API_URL

export async function sendMessage(messages) {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    return {
      success: false,
      message: '请先在 .env 文件中配置 DeepSeek API Key'
    }
  }

  try {
    const response = await axios.post(API_URL, {
      model: 'deepseek-chat',
      messages: messages,
      temperature: 0.7,
      max_tokens: 2048
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      timeout: 60000
    })

    if (response.data && response.data.choices && response.data.choices.length > 0) {
      return {
        success: true,
        content: response.data.choices[0].message.content
      }
    }

    return {
      success: false,
      message: 'API 返回格式错误'
    }
  } catch (error) {
    console.error('DeepSeek API Error:', error)
    return {
      success: false,
      message: error.response?.data?.error?.message || error.message || '请求失败，请稍后重试'
    }
  }
}

export async function generateStudyReport(detections) {
  const prompt = `根据以下视频识别结果，生成一份学习报告：\n\n识别到的物体：\n${detections.map((d, i) => `${i + 1}. ${d.class} - 置信度: ${(d.score * 100).toFixed(1)}%`).join('\n')}\n\n请分析这些物体可能涉及的学习主题，提供相关知识介绍和学习建议。`

  const messages = [
    { role: 'system', content: '你是一个智能学习助手，请用友好的语言提供学习建议和知识讲解。' },
    { role: 'user', content: prompt }
  ]

  return sendMessage(messages)
}

export async function generateReviewPlan(topics) {
  const prompt = `根据以下学习内容，生成一个复习计划：\n\n学习主题：${topics}\n\n请制定一个详细的复习计划，包括复习时间安排、重点知识点、练习建议等。`

  const messages = [
    { role: 'system', content: '你是一个智能学习助手，请帮助用户制定科学的复习计划。' },
    { role: 'user', content: prompt }
  ]

  return sendMessage(messages)
}

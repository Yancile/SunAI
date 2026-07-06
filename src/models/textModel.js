import axios from 'axios'

const API_KEY = import.meta.env.VITE_ZHIPU_API_KEY
const API_URL = import.meta.env.VITE_ZHIPU_API_URL

export async function sendMessage(messages) {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    return {
      success: false,
      message: '请先在 .env 文件中配置智谱 AI API Key'
    }
  }

  try {
    const response = await axios.post(API_URL, {
      model: 'glm-4-plus',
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
    console.error('智谱 AI API Error:', error)
    return {
      success: false,
      message: error.response?.data?.error?.message || error.message || '请求失败，请稍后重试'
    }
  }
}

export async function generateStudyReport(objectCounter) {
  const sortedObjects = Object.entries(objectCounter)
    .sort((a, b) => b[1] - a[1])
    .map(([classname, count], idx) => `${idx + 1}. ${classname} - 出现次数: ${count}次`)
    .join('\n')

  const totalFrames = Object.values(objectCounter).reduce((sum, count) => sum + count, 0)
  const topObjects = Object.entries(objectCounter)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([classname]) => classname)
    .join('、')

  const prompt = `根据以下视频分析结果，生成一份详细的学习报告：

## 视频分析数据
- 总检测帧数: ${totalFrames}
- 检测到的物体数量: ${Object.keys(objectCounter).length} 种

## 物体出现频次排名（按出现次数从高到低）
${sortedObjects}

## Top 3 主要物体
${topObjects}

请按照以下结构生成报告：
1. **Top 物体列表**：列出出现次数最多的5个物体，说明它们在视频中的重要性
2. **场景判断**：根据这些物体推测视频可能拍摄的场景（如室内、户外、交通等）
3. **学习建议**：针对这些物体相关的知识领域，提供具体的学习方向和建议

请用友好、鼓励的语言，使用markdown格式输出。`

  const messages = [
    { role: 'system', content: '你是一个智能学习助手，请用友好的语言提供学习建议和知识讲解。使用markdown格式输出。' },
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
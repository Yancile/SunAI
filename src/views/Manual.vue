<template>
  <div class="manual-page">
    <div class="manual-container">
      <div class="page-header">
        <span class="header-icon">📖</span>
        <div class="header-text">
          <h1>使用手册</h1>
          <p class="header-subtitle">快速上手智能学习助手，解锁所有功能</p>
        </div>
      </div>

      <div class="nav-cards">
        <div v-for="nav in navItems" :key="nav.id" class="nav-card" @click="scrollToSection(nav.id)">
          <span class="nav-icon">{{ nav.icon }}</span>
          <span class="nav-label">{{ nav.label }}</span>
        </div>
      </div>

      <div id="section-1" class="manual-section">
        <div class="section-header">
          <span class="section-icon">💬</span>
          <div class="section-title-wrapper">
            <h2>1. 知识问答</h2>
            <span class="section-badge">智能问答</span>
          </div>
        </div>
        <div class="section-content">
          <div class="feature-grid">
            <div class="feature-card">
              <span class="feature-icon">📚</span>
              <div class="feature-info">
                <h3>支持的问题类型</h3>
                <ul>
                  <li>学术知识查询</li>
                  <li>编程问题解答</li>
                  <li>学习方法咨询</li>
                  <li>复习计划制定</li>
                </ul>
              </div>
            </div>
            <div class="feature-card">
              <span class="feature-icon">📋</span>
              <div class="feature-info">
                <h3>使用步骤</h3>
                <ol>
                  <li>在输入框中输入您的问题</li>
                  <li>点击发送按钮或按回车键</li>
                  <li>等待 AI 回答并查看结果</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="section-2" class="manual-section">
        <div class="section-header">
          <span class="section-icon">🖼️</span>
          <div class="section-title-wrapper">
            <h2>2. 图片识别</h2>
            <span class="section-badge">AI识别</span>
          </div>
        </div>
        <div class="section-content">
          <div class="tags-row">
            <span class="tag">支持 JPG/PNG 格式</span>
            <span class="tag">显示置信度</span>
            <span class="tag">Top 5 识别结果</span>
            <span class="tag">中文标签</span>
          </div>
          <div class="steps-card">
            <h3>使用步骤</h3>
            <div class="step-item">
              <span class="step-number">1</span>
              <span>点击输入框旁的上传按钮</span>
            </div>
            <div class="step-item">
              <span class="step-number">2</span>
              <span>选择要识别的图片文件</span>
            </div>
            <div class="step-item">
              <span class="step-number">3</span>
              <span>等待识别完成，查看结果</span>
            </div>
          </div>
        </div>
      </div>

      <div id="section-3" class="manual-section">
        <div class="section-header">
          <span class="section-icon">🎬</span>
          <div class="section-title-wrapper">
            <h2>3. 视频分析</h2>
            <span class="section-badge">逐帧检测</span>
          </div>
        </div>
        <div class="section-content">
          <div class="tags-row">
            <span class="tag">支持 MP4/WebM 格式</span>
            <span class="tag">多物体识别</span>
            <span class="tag">生成学习报告</span>
            <span class="tag">实时分析</span>
          </div>
          <div class="steps-card">
            <h3>使用步骤</h3>
            <div class="step-item">
              <span class="step-number">1</span>
              <span>点击视频上传按钮</span>
            </div>
            <div class="step-item">
              <span class="step-number">2</span>
              <span>选择要分析的视频文件</span>
            </div>
            <div class="step-item">
              <span class="step-number">3</span>
              <span>等待系统逐帧检测物体</span>
            </div>
            <div class="step-item">
              <span class="step-number">4</span>
              <span>点击生成学习报告查看详情</span>
            </div>
          </div>
        </div>
      </div>

      <div id="section-4" class="manual-section">
        <div class="section-header">
          <span class="section-icon">📷</span>
          <div class="section-title-wrapper">
            <h2>4. 摄像头监测</h2>
            <span class="section-badge">实时监测</span>
          </div>
        </div>
        <div class="section-content">
          <div class="tags-row">
            <span class="tag">实时画面识别</span>
            <span class="tag">多物体检测</span>
            <span class="tag">学习报告生成</span>
            <span class="tag">隐私保护</span>
          </div>
          <div class="steps-card">
            <h3>使用步骤</h3>
            <div class="step-item">
              <span class="step-number">1</span>
              <span>点击输入框旁的摄像头按钮</span>
            </div>
            <div class="step-item">
              <span class="step-number">2</span>
              <span>授权浏览器访问摄像头</span>
            </div>
            <div class="step-item">
              <span class="step-number">3</span>
              <span>点击开始检测按钮启动实时识别</span>
            </div>
            <div class="step-item">
              <span class="step-number">4</span>
              <span>查看实时识别结果或生成报告</span>
            </div>
          </div>
        </div>
      </div>

      <div id="section-5" class="manual-section">
        <div class="section-header">
          <span class="section-icon">📋</span>
          <div class="section-title-wrapper">
            <h2>5. 效率与工具</h2>
            <span class="section-badge">学习管理</span>
          </div>
        </div>
        <div class="section-content">
          <div class="tools-table">
            <table>
              <thead>
                <tr>
                  <th>工具名称</th>
                  <th>功能说明</th>
                  <th>入口位置</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span class="tool-emoji">✅</span> 待办事项</td>
                  <td>管理日常任务，提高工作效率</td>
                  <td>效率与工具 → 待办事项</td>
                </tr>
                <tr>
                  <td><span class="tool-emoji">🎯</span> 长期目标</td>
                  <td>设定目标，追踪进度，培养习惯</td>
                  <td>效率与工具 → 长期目标</td>
                </tr>
                <tr>
                  <td><span class="tool-emoji">📝</span> 备忘录</td>
                  <td>快速记录，随时查看，添加提醒</td>
                  <td>效率与工具 → 备忘录</td>
                </tr>
                <tr>
                  <td><span class="tool-emoji">📅</span> 日程管理</td>
                  <td>安排日程，合理规划时间</td>
                  <td>效率与工具 → 日程管理</td>
                </tr>
                <tr>
                  <td><span class="tool-emoji">📒</span> 笔记本</td>
                  <td>整理笔记，知识管理，Markdown支持</td>
                  <td>效率与工具 → 笔记本</td>
                </tr>
                <tr>
                  <td><span class="tool-emoji">🔗</span> 网站导航</td>
                  <td>收藏网址，便捷访问学习资源</td>
                  <td>效率与工具 → 网站导航</td>
                </tr>
                <tr>
                  <td><span class="tool-emoji">🍅</span> 番茄钟</td>
                  <td>专注工作，劳逸结合，提高效率</td>
                  <td>效率与工具 → 番茄钟</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="usage-tip">
            <span class="tip-icon">💡</span>
            <p>点击左侧导航栏的「效率与工具」进入工具页面，选择需要的工具即可使用。</p>
          </div>
        </div>
      </div>

      <div id="section-6" class="manual-section">
        <div class="section-header">
          <span class="section-icon">📊</span>
          <div class="section-title-wrapper">
            <h2>6. 个人中心</h2>
            <span class="section-badge">用户信息</span>
          </div>
        </div>
        <div class="section-content">
          <div class="content-list">
            <div class="list-item">
              <span class="list-icon">👤</span>
              <div>
                <span class="list-title">用户头像</span>
                <span class="list-desc">自定义个人头像</span>
              </div>
            </div>
            <div class="list-item">
              <span class="list-icon">👨‍💼</span>
              <div>
                <span class="list-title">用户名</span>
                <span class="list-desc">查看和修改用户名</span>
              </div>
            </div>
            <div class="list-item">
              <span class="list-icon">�</span>
              <div>
                <span class="list-title">学习统计</span>
                <span class="list-desc">查看学习数据统计</span>
              </div>
            </div>
          </div>
          <div class="content-list">
            <div class="list-item">
              <span class="list-icon">📚</span>
              <div>
                <span class="list-title">我的学习记录</span>
                <span class="list-desc">查看历史学习记录</span>
              </div>
            </div>
            <div class="list-item">
              <span class="list-icon">⚙️</span>
              <div>
                <span class="list-title">系统设置</span>
                <span class="list-desc">进入系统设置页面</span>
              </div>
            </div>
            <div class="list-item">
              <span class="list-icon">🏠</span>
              <div>
                <span class="list-title">返回首页</span>
                <span class="list-desc">快速返回对话首页</span>
              </div>
            </div>
          </div>
          <div class="stats-preview">
            <h3>📈 数据统计</h3>
            <div class="stats-grid">
              <div class="stat-item">
                <span class="stat-num">对话次数</span>
              </div>
              <div class="stat-item">
                <span class="stat-num">图片识别</span>
              </div>
              <div class="stat-item">
                <span class="stat-num">视频分析</span>
              </div>
              <div class="stat-item">
                <span class="stat-num">摄像头检测</span>
              </div>
            </div>
          </div>
          <div class="usage-tip">
            <span class="tip-icon">💡</span>
            <p>点击左侧导航栏的「个人中心」进入，可查看和编辑个人信息。</p>
          </div>
        </div>
      </div>

      <div id="section-7" class="manual-section">
        <div class="section-header">
          <span class="section-icon">⚙️</span>
          <div class="section-title-wrapper">
            <h2>7. 系统设置</h2>
            <span class="section-badge">配置管理</span>
          </div>
        </div>
        <div class="section-content">
          <h3>🎨 主题设置</h3>
          <div class="content-list">
            <div class="list-item">
              <span class="list-icon">🖼️</span>
              <div>
                <span class="list-title">选择背景图片</span>
                <span class="list-desc">提供12种精美背景供选择，包括默认、紫色梦幻、山脉风光等</span>
              </div>
            </div>
          </div>
          <div class="usage-tip">
            <span class="tip-icon">💡</span>
            <p>点击背景图片缩略图即可切换，选中的背景会有蓝色边框标识。</p>
          </div>

          <h3>ℹ️ 关于</h3>
          <div class="about-info">
            <div class="about-item">
              <span class="about-label">版本：</span>
              <span class="about-value">1.0.0</span>
            </div>
            <div class="about-item">
              <span class="about-label">技术栈：</span>
              <span class="about-value">Vue 3 + Vite + TensorFlow.js</span>
            </div>
            <div class="about-item">
              <span class="about-label">模型：</span>
              <span class="about-value">智普 AI、MobileNet、COCO-SSD</span>
            </div>
            <div class="about-item">
              <span class="about-label">作者：</span>
              <span class="about-value">Yancy</span>
            </div>
            <div class="about-item">
              <span class="about-label">邮箱：</span>
              <span class="about-value">sunbrust751@outlook.com</span>
            </div>
          </div>

          <div class="usage-tip">
            <span class="tip-icon">💡</span>
            <p>点击左侧导航栏的「系统设置」进入，可更换背景图片或查看应用信息。</p>
          </div>
        </div>
      </div>

      <div id="section-8" class="manual-section">
        <div class="section-header">
          <span class="section-icon">📋</span>
          <div class="section-title-wrapper">
            <h2>8. 历史记录</h2>
            <span class="section-badge">记录管理</span>
          </div>
        </div>
        <div class="section-content">
          <div class="content-list">
            <div class="list-item">
              <span class="list-icon">💬</span>
              <div>
                <span class="list-title">对话历史</span>
                <span class="list-desc">查看和管理历史对话记录</span>
              </div>
            </div>
            <div class="list-item">
              <span class="list-icon">🖼️</span>
              <div>
                <span class="list-title">图片识别历史</span>
                <span class="list-desc">查看历史图片识别结果</span>
              </div>
            </div>
            <div class="list-item">
              <span class="list-icon">🎬</span>
              <div>
                <span class="list-title">视频分析历史</span>
                <span class="list-desc">查看历史视频分析报告</span>
              </div>
            </div>
            <div class="list-item">
              <span class="list-icon">🗑️</span>
              <div>
                <span class="list-title">清除记录</span>
                <span class="list-desc">一键清除所有历史记录</span>
              </div>
            </div>
          </div>
          <div class="usage-tip">
            <span class="tip-icon">💡</span>
            <p>点击左侧导航栏的「历史记录」进入，可查看和管理所有历史数据。</p>
          </div>
        </div>
      </div>

      <div id="section-9" class="manual-section">
        <div class="section-header">
          <span class="section-icon">❓</span>
          <div class="section-title-wrapper">
            <h2>9. 常见问题</h2>
            <span class="section-badge">FAQ</span>
          </div>
        </div>
        <div class="section-content">
          <div class="faq-list">
            <div class="faq-item">
              <div class="faq-question">
                <span class="faq-icon">Q</span>
                <span>为什么知识问答功能无法使用？</span>
              </div>
              <div class="faq-answer">
                <span class="faq-icon">A</span>
                <span>请检查系统设置中的 API Key 是否配置正确。需要在 .env 文件中设置 VITE_ZHIPU_API_KEY_ID 和 VITE_ZHIPU_API_KEY。</span>
              </div>
            </div>
            <div class="faq-item">
              <div class="faq-question">
                <span class="faq-icon">Q</span>
                <span>图片识别显示"未知"怎么办？</span>
              </div>
              <div class="faq-answer">
                <span class="faq-icon">A</span>
                <span>这可能是因为图片中的物体不在模型的识别范围内。请尝试使用更清晰的图片，或确保物体在画面中占据足够大的比例。</span>
              </div>
            </div>
            <div class="faq-item">
              <div class="faq-question">
                <span class="faq-icon">Q</span>
                <span>摄像头无法启动怎么办？</span>
              </div>
              <div class="faq-answer">
                <span class="faq-icon">A</span>
                <span>请确保浏览器已授权访问摄像头权限。建议在 HTTPS 或 localhost 环境下使用，部分浏览器在 HTTP 环境下可能无法访问摄像头。</span>
              </div>
            </div>
            <div class="faq-item">
              <div class="faq-question">
                <span class="faq-icon">Q</span>
                <span>数据丢失了怎么办？</span>
              </div>
              <div class="faq-answer">
                <span class="faq-icon">A</span>
                <span>系统会自动保存数据到本地浏览器。如果数据丢失，可以尝试在系统设置中导入之前导出的备份文件。建议定期导出数据进行备份。</span>
              </div>
            </div>
            <div class="faq-item">
              <div class="faq-question">
                <span class="faq-icon">Q</span>
                <span>如何提高识别准确率？</span>
              </div>
              <div class="faq-answer">
                <span class="faq-icon">A</span>
                <span>1. 确保光线充足，物体清晰可见；2. 物体在画面中占据足够大的比例；3. 避免物体遮挡；4. 在系统设置中调整检测灵敏度参数。</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const navItems = [
  { id: 'section-1', icon: '💬', label: '知识问答' },
  { id: 'section-2', icon: '🖼️', label: '图片识别' },
  { id: 'section-3', icon: '🎬', label: '视频分析' },
  { id: 'section-4', icon: '📷', label: '摄像头监测' },
  { id: 'section-5', icon: '📋', label: '效率与工具' },
  { id: 'section-6', icon: '📊', label: '个人中心' },
  { id: 'section-7', icon: '⚙️', label: '系统设置' },
  { id: 'section-8', icon: '📋', label: '历史记录' }
]

const scrollToSection = (id) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<style scoped>
.manual-page {
  min-height: 100vh;
  padding: 24px;
}

.manual-container {
  max-width: 900px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 32px;
  padding: 32px;
  background: #FFFFFF;
  border-radius: 20px;
  color: #333;
}

.header-icon {
  font-size: 40px;
}

.header-text {
  text-align: center;
}

.header-text h1 {
  font-size: 32px;
  margin: 0;
  font-weight: 600;
}

.header-subtitle {
  font-size: 16px;
  margin: 8px 0 0 0;
  opacity: 0.9;
}

.nav-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 32px;
}

.nav-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(245, 166, 35, 0.1);
  border: 2px solid transparent;
}

.nav-icon {
  font-size: 28px;
}

.nav-label {
  font-size: 13px;
  color: #333;
  font-weight: 500;
}

.manual-section {
  background: #fff;
  border-radius: 16px;
  padding: 28px;
  margin-bottom: 24px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}

.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.section-icon {
  font-size: 28px;
}

.section-title-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
}

.section-title-wrapper h2 {
  font-size: 22px;
  color: #333;
  margin: 0;
}

.section-badge {
  padding: 4px 12px;
  background: rgba(245, 166, 35, 0.1);
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.feature-card {
  display: flex;
  gap: 14px;
  background: #FAFAFA;
  padding: 20px;
  border-radius: 12px;
}

.feature-icon {
  font-size: 32px;
}

.feature-info h3 {
  font-size: 15px;
  color: #333;
  margin: 0 0 10px 0;
  font-weight: 600;
}

.feature-info ul,
.feature-info ol {
  margin: 0;
  padding-left: 20px;
}

.feature-info li {
  color: #666;
  margin-bottom: 6px;
  font-size: 14px;
}

.tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.tag {
  padding: 6px 16px;
  background: linear-gradient(135deg, rgba(245, 166, 35, 0.1) 0%, rgba(255, 185, 79, 0.1) 100%);
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
}

.steps-card {
  background: #FAFAFA;
  padding: 20px;
  border-radius: 12px;
}

.steps-card h3 {
  font-size: 15px;
  color: #333;
  margin: 0 0 16px 0;
  font-weight: 600;
}

.step-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}

.step-item:last-child {
  margin-bottom: 0;
}

.step-number {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(245, 166, 35, 0.1);
  color: #333333;
  border-radius: 50%;
  font-size: 14px;
  font-weight: 600;
  flex-shrink: 0;
}

.step-item span:last-child {
  color: #666;
  font-size: 14px;
  line-height: 1.5;
}

.tools-table,
.settings-table {
  overflow-x: auto;
  margin-bottom: 20px;
}

.tools-table table,
.settings-table table {
  width: 100%;
  border-collapse: collapse;
}

.tools-table th,
.settings-table th {
  padding: 12px 16px;
  text-align: left;
  background: rgba(245, 166, 35, 0.1);
  color: #333333;
  border-bottom: 1px solid #F0F0F0;
  font-size: 13px;
  font-weight: 600;
}

.tools-table th:first-child,
.settings-table th:first-child {
  border-radius: 8px 0 0 0;
}

.tools-table th:last-child,
.settings-table th:last-child {
  border-radius: 0 8px 0 0;
}

.tools-table td,
.settings-table td {
  padding: 12px 16px;
  border-bottom: 1px solid #F0F0F0;
  font-size: 14px;
  color: #555;
}

.tool-emoji,
.setting-emoji {
  margin-right: 8px;
}

.usage-tip {
  display: flex;
  gap: 10px;
  padding: 16px;
  background: #FFF8E7;
  border-radius: 10px;
}

.tip-icon {
  font-size: 20px;
  flex-shrink: 0;
}

.usage-tip p {
  margin: 0;
  color: #666;
  font-size: 14px;
  line-height: 1.5;
}

.content-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.list-item {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: #FAFAFA;
  border-radius: 10px;
}

.list-icon {
  font-size: 24px;
}

.list-item div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.list-title {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.list-desc {
  font-size: 12px;
  color: #999;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.faq-item {
  background: #FAFAFA;
  border-radius: 12px;
  overflow: hidden;
}

.faq-question {
  display: flex;
  gap: 10px;
  padding: 16px;
  background: #fff;
  border-bottom: 1px solid #F0F0F0;
}

.faq-answer {
  display: flex;
  gap: 10px;
  padding: 16px;
}

.faq-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #F5A623;
  color: #fff;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 600;
  flex-shrink: 0;
}

.faq-question span:last-child {
  color: #333;
  font-weight: 500;
  font-size: 14px;
}

.faq-answer span:last-child {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
}

.stats-preview {
  background: #FAFAFA;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
}

.stats-preview h3 {
  font-size: 15px;
  color: #333;
  margin: 0 0 16px 0;
  font-weight: 600;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.stat-item {
  text-align: center;
  padding: 12px;
  background: #fff;
  border-radius: 8px;
}

.stat-num {
  font-size: 13px;
  color: #666;
}

.about-info {
  background: #FAFAFA;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
}

.about-item {
  display: flex;
  gap: 8px;
  padding: 8px 0;
  border-bottom: 1px solid #F0F0F0;
}

.about-item:last-child {
  border-bottom: none;
}

.about-label {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.about-value {
  color: #666;
  font-size: 14px;
}

@media (max-width: 768px) {
  .nav-cards {
    grid-template-columns: repeat(2, 1fr);
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }

  .content-list {
    grid-template-columns: 1fr;
  }

  .manual-section {
    padding: 20px;
  }

  .page-header {
    flex-direction: column;
    padding: 24px;
  }
}
</style>
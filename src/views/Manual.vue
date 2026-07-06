<template>
  <div class="manual-page">
    <div class="manual-container">
      <div class="page-header">
        <span class="header-icon">📖</span>
        <h1>使用手册</h1>
        <span class="header-decoration">☀️</span>
      </div>

      <div class="manual-section">
        <div class="section-header">
          <span class="section-icon">💡</span>
          <h2>1. 知识问答</h2>
        </div>
        <div class="section-content">
          <p>在输入框中输入您的问题，智能学习伙伴会使用 DeepSeek 大语言模型为您提供专业的回答。</p>
          <div class="feature-card">
            <span class="feature-icon">💡</span>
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
        </div>
      </div>

      <div class="manual-section">
        <div class="section-header">
          <span class="section-icon">🖼️</span>
          <h2>2. 图片识别</h2>
        </div>
        <div class="section-content">
          <p>点击 📎 按钮上传图片，系统会使用 MobileNet 模型识别图片中的物体。</p>
          <div class="feature-card">
            <span class="feature-icon">🖼️</span>
            <div class="feature-info">
              <h3>功能特点</h3>
              <ul>
                <li>支持 JPG、PNG 等常见图片格式</li>
                <li>显示识别结果及置信度</li>
                <li>提供 Top 5 识别结果</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="manual-section">
        <div class="section-header">
          <span class="section-icon">🎬</span>
          <h2>3. 视频分析</h2>
        </div>
        <div class="section-content">
          <p>点击 🎬 按钮上传视频，系统会使用 COCO-SSD 模型逐帧检测视频中的物体。</p>
          <div class="feature-card">
            <span class="feature-icon">🎬</span>
            <div class="feature-info">
              <h3>功能特点</h3>
              <ul>
                <li>支持 MP4、WebM 等视频格式</li>
                <li>识别视频中的多个物体</li>
                <li>分析完成后可生成学习报告</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="manual-section">
        <div class="section-header">
          <span class="section-icon">📹</span>
          <h2>4. 摄像头监测</h2>
        </div>
        <div class="section-content">
          <p>点击 📹 按钮开启摄像头，系统会实时监测并识别画面中的物体。</p>
          <div class="feature-card">
            <span class="feature-icon">📹</span>
            <div class="feature-info">
              <h3>注意事项</h3>
              <ul>
                <li>需要浏览器摄像头权限</li>
                <li>建议在 HTTPS 或 localhost 环境下使用</li>
                <li>点击开始检测按钮启动实时识别</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="manual-section">
        <div class="section-header">
          <span class="section-icon">📋</span>
          <h2>5. 生成学习报告</h2>
        </div>
        <div class="section-content">
          <p>视频分析完成后，点击「生成学习报告」按钮，系统会根据识别结果生成详细的学习报告。</p>
          <div class="feature-card">
            <span class="feature-icon">📋</span>
            <div class="feature-info">
              <h3>报告内容</h3>
              <ul>
                <li>识别物体的知识介绍</li>
                <li>相关学习主题分析</li>
                <li>学习建议和资源推荐</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="manual-section">
        <div class="section-header">
          <span class="section-icon">🔑</span>
          <h2>6. API 配置</h2>
        </div>
        <div class="section-content">
          <p>要使用知识问答功能，需要配置智谱 AI API Key。</p>
          <div class="feature-card">
            <span class="feature-icon">🔑</span>
            <div class="feature-info">
              <h3>配置步骤</h3>
              <ol>
                <li>复制 <code>.env</code> 文件</li>
                <li>将 <code>VITE_ZHIPU_API_KEY_ID</code> 设置为您的 API Key ID</li>
                <li>将 <code>VITE_ZHIPU_API_KEY</code> 设置为您的 API Key</li>
                <li>重启开发服务器</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.manual-page {
  min-height: 100vh;
  padding: 24px;
  position: relative;
}

.manual-page::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.5);
  pointer-events: none;
  z-index: 0;
}

.manual-container {
  position: relative;
  z-index: 1;
}

.manual-container {
  max-width: 800px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 32px;
}

.header-icon {
  font-size: 32px;
}

.manual-container h1 {
  font-size: 28px;
  color: #333333;
  margin: 0;
}

.header-decoration {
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

.manual-section {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.08);
}

.section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.section-icon {
  font-size: 24px;
}

.manual-section h2 {
  font-size: 20px;
  color: #333333;
  margin: 0;
}

.section-content p {
  color: #666666;
  line-height: 1.6;
  margin: 0 0 16px 0;
}

.feature-card {
  display: flex;
  gap: 16px;
  background: #F5F9FF;
  padding: 20px;
  border-radius: 12px;
  border-left: 4px solid #4A90E2;
}

.feature-icon {
  font-size: 36px;
}

.feature-info h3 {
  font-size: 16px;
  color: #333333;
  margin: 0 0 10px 0;
}

.feature-info ul,
.feature-info ol {
  margin: 0;
  padding-left: 20px;
}

.feature-info li {
  color: #666666;
  margin-bottom: 6px;
}

.feature-info code {
  background: #E8F4FD;
  padding: 2px 6px;
  border-radius: 4px;
  color: #4A90E2;
  font-size: 13px;
}
</style>

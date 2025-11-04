<template>
  <div class="empty-home">
    <div class="empty-content">
      <h1>首页</h1>
      <p>页面内容已清空</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomePage',
  data() {
    return {
      // 空页面数据
    }
  },
  mounted() {
    // 组件挂载时的逻辑
  }
}
</script>

<style scoped>
.empty-home {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f7fa;
}

.empty-content {
  text-align: center;
  padding: 40px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.empty-content h1 {
  margin: 0 0 16px 0;
  color: #303133;
  font-size: 24px;
}

.empty-content p {
  margin: 0;
  color: #606266;
  font-size: 16px;
}
</style>
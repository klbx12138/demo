<template>
  <div class="navbar">
    <div class="left-menu">
      <el-icon class="collapse-icon" @click="toggleSidebar"><component :is="appStore.isSidebarCollapse ? 'Expand' : 'Fold'" /></el-icon>
      <Breadcrumb />
    </div>
    <div class="right-menu">
      <!-- 右侧功能图标和用户头像 -->
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '@/store/modules/app'
import Breadcrumb from './Breadcrumb.vue'

const appStore = useAppStore()
const toggleSidebar = () => {
  appStore.toggleSidebar()
}
</script>

<style scoped>
/* 样式省略 */
</style>

<template>
  <div class="sidebar">
    <!-- 顶部 logo 和标题区域 -->
    <div class="logo-container">
      <el-avatar :src="logo" class="logo" />

      <!-- 侧边栏折叠时隐藏文本 -->
      <el-text v-if="!appStore.isSidebarCollapse" class="title">
        同福后台管理系统
      </el-text>
    </div>

    <!-- 可滚动区域（避免菜单过长溢出） -->
    <el-scrollbar class="sidebar-wrappper">
      <!-- Element Plus 菜单组件 -->
      <!-- 关键配置 -->
      <!-- :default-active="activiMenu"        当前激活菜单项 -->
      <!-- :collapse="appStore.isSidebarCollapse"  是否折叠 -->
      <!--  :unique-opened="true"         每次只允许展开一个根菜单 -->
      <!--  :collapse-transition="false"    禁用展开收起动画 -->
      <!-- router           根据路由自动跳转 -->
      <el-menu :default-active="activiMenu" :collapse="appStore.isSidebarCollapse" background-color="#001529"
        text-color="#bfcbd9" active-text-color="#409EFF" :unique-opened="true" :collapse-transition="false"
        mode="vertical" router>

        <!-- 根据路由渲染菜单项：会渲染 routes 的长度次 -->
        <sidebar-item v-for="route in routes" :key="route.path" :item="route" :base-path="route.path" />
      </el-menu>

    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
// logo 图片
import logo from '@/static/img/开心超人.png'

import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { useAppStore } from '@/store/modules/app';
import SidebarItem from './SidebarItem.vue';

// 全局状态（如侧边栏折叠）
const appStore = useAppStore()

// 当前路由对象
const route = useRoute()

// Vue Router 实例
const router = useRouter()

// 获取顶级路由配置（多少个路由就渲染多少个 sidebar-item）
const routes = computed(() => router.options.routes)

// 计算当前激活菜单项（支持 meta.activeMenu 手动高亮）
const activiMenu = computed(() => {
  const { meta, path } = route
  return meta.activeMenu ? meta.activeMenu as string : path
})
</script>

<style scoped>
.el-menu {
  border-right-width: 0;
}

.sidebar {
  display: flex;
  justify-content: center;
  flex-direction: column;
}

.logo-container {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: pink;
}

.title {
  background-color: palegoldenrod;
  display: flex;
  justify-content: center;
  align-items: center;
  width: auto;
  color: green;
}
</style>

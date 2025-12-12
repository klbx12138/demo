<template>
  <el-container class="app-wrapper">
    <el-aside width="210px">
      <Sidebar class="sidebar-container" />
    </el-aside>
    <el-container class="main-container" :class="{ 'is-collapse': appStore.isSidebarCollapse }">
      <el-header>
        <Header />
      </el-header>
      <el-main>
        <Tabs />
        <AppMain />
      </el-main>
    </el-container>
  </el-container>
</template>
<script setup lang="ts">
import Sidebar from './components/Sidebar/index.vue'
import Header from './components/Header/index.vue'
import Tabs from './components/Tabs.vue'
import AppMain from './components/AppMain.vue'
import { useAppStore } from '@/store/modules/app'
const appStore = useAppStore()
</script>
<style scoped lang="scss">
.app-wrapper {
  position: relative;
  height: 100%;
  width: 100%;
}

.sidebar-container {
  transition: width 0.28s;
  width: 210px !important;
  background-color: #001529;
  height: 100%;
  position: fixed;
  font-size: 0;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 1001;
  overflow: hidden;
}

.main-container {
  min-height: 100%;
  transition: margin-left .28s;
  // margin-left: 210px;
  position: relative;

  &.is-collapse {
    margin-left: 64px;

    .sidebar-container {
      width: 64px !important;
    }
  }
}

.el-header {
  padding: 0;
  height: 50px;
}
</style>

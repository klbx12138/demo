<template>
  <div class="tabs-view-container">
    <el-scrollbar class="tabs-view-scrollbar">
      <div class="tabs-view-wrapper">
        <router-link
          v-for="tab in tabsStore.visitedTabs"
          :key="tab.path"
          :to="{ path: tab.path, query: route.query }"
          class="tabs-view-item"
          :class="{ 'is-active': isActive(tab) }"
          @contextmenu.prevent="openMenu(tab, $event)"
        >
          {{ tab.title }}
          <el-icon v-if="!isAffix(tab)" class="el-icon-close" @click.prevent.stop="closeSelectedTab(tab)">
            <Close />
          </el-icon>
        </router-link>
      </div>
    </el-scrollbar>
    <!-- 这里可以添加右键菜单等高级功能 -->
  </div>
</template>

<script setup lang="ts">
import {  watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Tab } from '@/store/modules/tabs'
import { useTabsStore } from '@/store/modules/tabs'

const route = useRoute()
const router = useRouter()
const tabsStore = useTabsStore()

// 判断当前标签是否为活动状态
const isActive = (tab: Tab) => {
  return tab.path === route.path
}

// 判断标签是否为固定的（例如：首页）
const isAffix = (tab: Tab) => {
  // 你可以在路由 meta 中添加 affix: true 来固定标签页
  return tab.meta?.affix
}

// 添加标签
const addTab = () => {
  tabsStore.addTab(route)
}

// 关闭选中的标签
const closeSelectedTab = (view: Tab) => {
  tabsStore.removeTab(view.path)
  // 如果关闭的是当前页，则跳转到最后一个标签页或首页
  if (isActive(view)) {
    toLastTab()
  }
}

// 跳转到最后一个标签
const toLastTab = () => {
  const latestView = tabsStore.visitedTabs.slice(-1)[0]
  if (latestView) {
    router.push(latestView.path)
  } else {
    // 如果没有标签了，默认跳转到首页
    router.push('/')
  }
}

// 监听路由变化，自动添加标签
watch(
  () => route.path,
  () => {
    // 过滤掉不需要出现在标签页的路由
    if (route.meta && route.meta.noTab) {
      return
    }
    addTab()
  },
  { immediate: true } // 立即执行一次，保证刷新时也能添加
)

// 右键菜单功能（此处为占位，可根据业务需求实现）
const openMenu = (tab: Tab, e: MouseEvent) => {
  console.log('Right clicked on tab:', tab, 'at', e.x, e.y)
  // 在这里可以集成一个自定义的 contextmenu 组件
}

</script>

<style lang="scss" scoped>
.tabs-view-container {
  height: 34px;
  width: 100%;
  background: #fff;
  border-bottom: 1px solid #d8dce5;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, .12), 0 0 3px 0 rgba(0, 0, 0, .04);
  .tabs-view-wrapper {
    .tabs-view-item {
      display: inline-block;
      position: relative;
      cursor: pointer;
      height: 26px;
      line-height: 26px;
      border: 1px solid #d8dce5;
      color: #495060;
      background: #fff;
      padding: 0 8px;
      font-size: 12px;
      margin-left: 5px;
      margin-top: 4px;
      &:first-of-type {
        margin-left: 15px;
      }
      &:last-of-type {
        margin-right: 15px;
      }
      &.is-active {
        background-color: #42b983;
        color: #fff;
        border-color: #42b983;
        &::before {
          content: '';
          background: #fff;
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          position: relative;
          margin-right: 2px;
        }
      }
    }
  }
  .el-icon-close {
    width: 16px;
    height: 16px;
    vertical-align: 2px;
    border-radius: 50%;
    text-align: center;
    transition: all .3s cubic-bezier(.645, .045, .355, 1);
    transform-origin: 100% 50%;
    &:before {
      transform: scale(.6);
      display: inline-block;
      vertical-align: -3px;
    }
    &:hover {
      background-color: #b4bccc;
      color: #fff;
    }
  }
}
</style>

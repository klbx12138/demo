<template>
  <el-breadcrumb class="app-breadcrumb" separator="/">
    <transition-group name="breadcrumb">
      <!-- 面包屑导航列表 -->
      <el-breadcrumb-item v-for="(item, index) in levelList" :key="item.path">
        <!-- 最后一项或配置了 noRedirect 的项，不可点击 -->
        <span v-if="item.redirect === 'noRedirect' || index === levelList.length - 1" class="no-redirect">
          {{ item.meta.title }}
        </span>
        <!-- 其他项可点击跳转 -->
        <a v-else @click.prevent="handleLink(item)">{{ item.meta.title }}</a>
      </el-breadcrumb-item>
    </transition-group>
  </el-breadcrumb>
</template>

<script setup lang="ts">
import { ref, watch, onBeforeMount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { RouteLocationMatched } from 'vue-router'

import { compile } from 'path-to-regexp' // 用于处理动态路由

const route = useRoute()
const router = useRouter()

// 响应式的面包屑列表
const levelList = ref<RouteLocationMatched[]>([])

/**
 * 生成面包屑的核心函数
 */
const getBreadcrumb = () => {
  // route.matched 包含当前路由的所有嵌套路径片段的路由记录
  let matched = route.matched.filter(item => item.meta && item.meta.title)

  // 通常第一个应该是首页，如果不是，我们手动添加
  const first = matched[0]
  if (!isDashboard(first)) {
    // 这里假设你的首页路由的 name 是 'Dashboard'
    matched = ([{ path: '/home', meta: { title: '首页' } }] as any).concat(matched)
  }

  // 过滤掉那些在面包屑中明确配置为不显示的项目
  levelList.value = matched.filter(item => item.meta && item.meta.title && item.meta.breadcrumb !== false)
}

/**
 * 判断路由是否为首页
 */
const isDashboard = (route: RouteLocationMatched) => {
  const name = route && route.name
  if (!name) {
    return false
  }
  return name.toString().trim().toLocaleLowerCase() === 'Dashboard'.toLocaleLowerCase()
}

/**
 * 处理面包屑点击事件
 */
const handleLink = (item: RouteLocationMatched) => {
  const { redirect, path } = item
  // 如果有 redirect 属性，则直接重定向
  if (redirect) {
    router.push(redirect.toString())
    return
  }
  // 使用 path-to-regexp 编译路径，处理动态参数
  // 例如 /user/:id, route.params 是 { id: '123' }
  // toPath({ id: '123' }) -> /user/123
  const toPath = compile(path)
  router.push(toPath(route.params))
}

// 监听路由变化，实时更新面包屑
watch(
  () => route.path,
  (path) => {
    if (path.startsWith('/redirect/')) {
      return
    }
    getBreadcrumb()
  }
)

// 在组件挂载前执行一次，生成初始面包屑
onBeforeMount(() => {
  getBreadcrumb()
})
</script>

<style lang="scss" scoped>
.app-breadcrumb.el-breadcrumb {
  display: inline-block;
  font-size: 14px;
  line-height: 50px;
  margin-left: 8px;

  .no-redirect {
    color: #97a8be;
    cursor: text;
  }
}

/* breadcrumb transition */
.breadcrumb-enter-active,
.breadcrumb-leave-active {
  transition: all .5s;
}

.breadcrumb-enter-from,
.breadcrumb-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

.breadcrumb-leave-active {
  position: absolute;
}
</style>

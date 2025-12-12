<template>
  <div v-if="!item.meta || !item.meta.hidden">
    <template v-if="hasOneShowingChild(item.children || [], item) &&
      (!onlyOneChild?.children || (onlyOneChild as ExtendedRouteRecord)?.noShowingChildren)">
      <el-menu-item :index="resolvePath(onlyOneChild?.path ?? '')">
        <el-icon v-if="onlyOneChild?.meta?.icon">
          <component :is="onlyOneChild.meta.icon" />
        </el-icon>
        <template #title>{{ onlyOneChild?.meta?.title }}</template>
      </el-menu-item>
    </template>
    <el-sub-menu v-else :index="resolvePath(item.path)" popper-append-to-body>
      <template #title>
        <el-icon v-if="item.meta && item.meta.icon">
          <component :is="item.meta.icon" />
        </el-icon>
        <span>{{ item.meta?.title }}</span>
      </template>
      <SidebarItem v-for="child in item.children" :key="child.path" :is-nest="true" :item="child"
        :base-path="resolvePath(child.path)" class="nest-menu" />
    </el-sub-menu>
  </div>
</template>

<script setup lang="ts">
import { ref, type Ref, type PropType } from 'vue'
import path from 'path-browserify'
import type { RouteRecordRaw } from 'vue-router'

const props = defineProps({
  item: { type: Object as PropType<RouteRecordRaw>, required: true },
  basePath: { type: String, default: '' }
})
console.log("当前菜单项 item =", props.item.meta);

// 新增一个本地使用de交叉类型
type ExtendedRouteRecord = RouteRecordRaw & {
  noShowingChildren?: boolean
}
const onlyOneChild: Ref<RouteRecordRaw | null> = ref(null)

function hasOneShowingChild(children: Array<RouteRecordRaw>, parent: RouteRecordRaw) {
  const showingChildren = children.filter(item => {
    if (item.meta && item.meta.hidden) {
      return false
    } else {
      onlyOneChild.value = item as ExtendedRouteRecord
      return true
    }
  })
  if (showingChildren.length === 1) {
    return true
  }
  if (showingChildren.length === 0) {
    onlyOneChild.value = { ...parent, path: '', noShowingChildren: true } as ExtendedRouteRecord
    return true
  }
  return false
}

function resolvePath(routePath: string) {
  return path.resolve(props.basePath, routePath)
}
</script>

import { defineStore } from 'pinia'
import type { RouteLocationNormalized, RouteMeta } from 'vue-router'
export interface Tab {
  path: string
  title: string
  name: string
  meta?: RouteMeta // 将 meta 声明为可选属性，类型为 RouteMeta
}
export const useTabsStore = defineStore('tabs', {
  state: () => ({
    visitedTabs: [] as Tab[],
    cachedTabs: [] as string[], // 用于 keep-alive
  }),
  actions: {
    addTab(route: RouteLocationNormalized) {
      if (this.visitedTabs.some((v) => v.path === route.path)) return
      if (!route.meta.title || !route.name) return
      const newTab: Tab = {
        title: route.meta.title as string,
        path: route.path,
        name: route.name as string,
        meta: route.meta,
      }
      this.visitedTabs.push(newTab)
      // 添加到缓存列表
      if (route.meta.keepAlive) {
        this.cachedTabs.push(route.name as string)
      }
    },
    removeTab(path: string) {
      const index = this.visitedTabs.findIndex((v) => v.path === path)
      if (index !== -1) {
        const tab = this.visitedTabs[index]
        if (tab) {
          // 增加判断防止 undefined
          const tabName = tab.name
          this.visitedTabs.splice(index, 1)
          // 从缓存列表中移除
          const cacheIndex = this.cachedTabs.indexOf(tabName)
          if (cacheIndex > -1) {
            this.cachedTabs.splice(cacheIndex, 1)
          }
        }
      }
    },
  },
})

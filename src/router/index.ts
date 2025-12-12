import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import Layout from '@/layout/index.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    component: Layout,
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/home/Home.vue'),
        meta: { title: '首页', icon: 'HomeFilled', affix: true }, // affix: true 表示标签页不可关闭
      },
    ],
  },
  {
    path: '/system',
    component: Layout,
    redirect: '/system/user',
    meta: { title: '系统管理', icon: 'Setting' },
    children: [
      {
        path: 'user',
        name: 'UserManagement',
        component: () => import('@/views/home/Home.vue'),
        meta: { title: '用户管理', icon: 'User', keepAlive: true }, // keepAlive: true 表示该页面需要缓存
      },
      {
        path: 'role',
        name: 'RoleManagement',
        component: () => import('@/views/home/Home.vue'),
        meta: { title: '角色管理', icon: 'Avatar' },
      },
    ],
  },
  // ... 其他路由
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router

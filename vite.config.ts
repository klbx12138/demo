import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      // 凡是带 /api 开头的请求，全部转发到后端真实服务
      '/api': {
        target: 'http://localhost:8080', // 后端地址
        changeOrigin: true, // 把 Host 头也换掉
        rewrite: (path) => path.replace(/^\/api/, ''), // 可选：去掉前缀
      },
    },
  },
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})

import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

export default defineConfig({
  // 部署到 GitHub Pages 项目页时需要子路径前缀；本地开发保持根路径
  base: process.env.GITHUB_PAGES ? '/ux-ui/' : '/',
  plugins: [uni()],
  server: {
    // Node 默认把 localhost 绑到 ::1。Chrome 会先连 127.0.0.1，只监听 IPv6 时会打不开。
    host: '127.0.0.1',
    port: 5173,
  },
})

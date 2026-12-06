
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      proxy: mode === 'development' ? {
        '/api': {
          target: 'https://car-rantal-systemm.onrender.com',
          changeOrigin: true,
          secure: false,
        },
      } : {},
    },
  }
})

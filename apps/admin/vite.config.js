import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // /api/... chuyển sang server Node → code React chỉ cần fetch('/api/...')
  server: { port: 5174, proxy: { '/api': 'http://localhost:3000' } },
})

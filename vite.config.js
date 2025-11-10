import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['zustand', 'zod'] // force Vite to pre-bundle these ESM modules
  },
  build: {
    target: 'esnext', // modern JS
    sourcemap: false
  },
  server: {
    port: 5173,
    open: true
  },
   base: '/electronics-store/',
})

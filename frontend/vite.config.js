import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.CF_PAGES ? '/' : (process.env.VITE_BASE || '/MSP/'),
  plugins: [react()],
  server: {
    proxy: { '/api': 'http://localhost:5000' }
  }
})

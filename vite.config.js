import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dos páginas: el CV (/) y el anexo de fotografía (/photography/)
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        photography: resolve(import.meta.dirname, 'photography/index.html'),
      },
    },
  },
})

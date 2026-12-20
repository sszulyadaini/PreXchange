import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'decimal.js-light': fileURLToPath(new URL('./node_modules/decimal.js-light/decimal.js', import.meta.url)),
    },
  },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The relative base lets the site work from any repository name
export default defineConfig({
  base: './',
  plugins: [react()],
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { staticPages } from './build/static-pages'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticPages()],
})

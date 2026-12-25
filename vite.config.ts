import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/developer-portfolio/',
  build: { outDir: 'build' },
  server: { port: 3000, open: true },
})

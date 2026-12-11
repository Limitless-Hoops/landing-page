import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { limitlessUi } from '@lh/ui/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    limitlessUi({ localPath: process.env.LH_UI_PATH }),
  ],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: ['limitlesshoops.dev'],
  },
})

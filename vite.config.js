import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // He line add kar

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // He function ithe call kar
  ],
})
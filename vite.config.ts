import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  server: {
    // Configuración CORS para el servidor de desarrollo de Vite
    cors: {
      origin: ['http://localhost:3000', 'https://tu-app-de-produccion.com'],
      methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
    },
  },
})

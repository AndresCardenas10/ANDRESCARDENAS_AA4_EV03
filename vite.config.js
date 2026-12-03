import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuracion de Vite.
// En desarrollo, todas las peticiones a /api se reenvian al backend del SGB
// (API REST de la evidencia GA7-220501096-AA5-EV04) que corre en el puerto 3000.
export default defineConfig({
  plugins: [react()],
  // Configuracion de las pruebas unitarias (Vitest)
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/pruebas/configuracion.js',
    include: ['src/pruebas/**/*.test.{js,jsx}'],
    coverage: { reporter: ['text', 'html'], include: ['src/lib/**', 'src/componentes/**'] },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.VITE_API_PROXY || 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
});

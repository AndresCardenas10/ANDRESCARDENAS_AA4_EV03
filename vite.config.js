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
    // Criterio de salida del plan de pruebas (GA9/GA11): la cobertura de lineas no puede bajar de 60 %
    coverage: { reporter: ['text', 'html'], include: ['src/lib/**', 'src/componentes/**'], thresholds: { lines: 60 } },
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

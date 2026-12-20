import vue from '@vitejs/plugin-vue';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Proxy del servidor de desarrollo hacia la API: evita CORS y el certificado autofirmado. El destino sale de
  // VITE_API_PROXY_TARGET (archivo .env opcional, ver .env.example).
  const env = loadEnv(mode, process.cwd(), '');
  const proxy = { target: env.VITE_API_PROXY_TARGET || 'https://localhost:44340', changeOrigin: true, secure: false };

  return {
    plugins: [vue()],
    server: {
      port: 5173,
      proxy: {
        '/simaveh': proxy,
        '/version': proxy,
        '/auth': proxy,
        '/mantenimientos-proximos': proxy,
      },
    },
    // Los iconos se importan de a uno y no se preempaquetan: el paquete entero pesa 6 MB.
    optimizeDeps: { exclude: ['@tabler/icons-vue'] },
    test: { environment: 'jsdom', include: ['src/**/*.test.ts'] },
  };
});

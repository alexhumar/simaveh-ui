import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import { defineConfig, loadEnv } from 'vite';

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string };

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiTarget = env.VITE_API_PROXY_TARGET || 'https://localhost:44340';
  // La API local usa el certificado de desarrollo de ASP.NET (autofirmado): secure: false.
  const proxy = { target: apiTarget, changeOrigin: true, secure: false };

  return {
    plugins: [react()],
    define: {
      __APP_VERSION__: JSON.stringify(version),
    },
    build: {
      rolldownOptions: {
        output: {
          // Dependencias en chunks propios: el bundle principal queda chico y el navegador las conserva en cache
          // entre versiones del front (cambian mucho menos que el codigo de la app).
          codeSplitting: {
            groups: [
              {
                name: 'react',
                test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
              },
              { name: 'mantine', test: /node_modules[\\/]@mantine[\\/]/ },
              { name: 'tanstack', test: /node_modules[\\/]@tanstack[\\/]/ },
              { name: 'formularios', test: /node_modules[\\/](zod|react-hook-form|@hookform)[\\/]/ },
              { name: 'utilidades', test: /node_modules[\\/](axios|dayjs)[\\/]/ },
              { name: 'iconos', test: /node_modules[\\/]@tabler[\\/]/ },
            ],
          },
        },
      },
    },
    server: {
      proxy: {
        '/simaveh': proxy,
        '/version': proxy,
        '/auth': proxy,
        '/mantenimientos-proximos': proxy,
      },
    },
  };
});

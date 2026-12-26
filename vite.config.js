import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // 1. Сначала объявляем env — внутри функции, до return
  const env = loadEnv(mode, process.cwd(), '');

  console.log('KEY =', env.API_NINJAS_KEY); // временный лог, потом уберём

  // 2. Потом возвращаем конфиг, где env уже доступен
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: 'https://api.api-ninjas.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '/v2'),
          headers: env.API_NINJAS_KEY
            ? { 'X-Api-Key': env.API_NINJAS_KEY }
            : {},
        },
      },
    },
  };
});

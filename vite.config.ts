import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type ConfigEnv } from 'vite';

export default defineConfig((env: Partial<ConfigEnv> = {}) => {
  const mode = env.mode ?? 'dev';
  // Load environment variables based on the current mode
  const envMode = loadEnv(mode, process.cwd(), '');
  const target = envMode.VITE_API_BASE_URL;

  return {
    plugins: [react()],
    server: {
      host: '0.0.0.0',
      port: 5173,
      watch: {
        usePolling: true,
      },
      proxy: {
        '/api': {
          target,
          changeOrigin: true,
          secure: false,
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  };
});

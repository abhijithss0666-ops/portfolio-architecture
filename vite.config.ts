import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/portfolio-architecture/',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
});

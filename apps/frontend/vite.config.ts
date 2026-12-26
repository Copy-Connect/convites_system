import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // Site e API no mesmo endereço, como em produção: o cookie da sessão funciona igual.
  server: { port: 5173, proxy: { '/api': process.env.API_PROXY || 'http://localhost:3000' } },
});

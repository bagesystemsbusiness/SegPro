import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' faz o site funcionar em qualquer endereço (raiz do domínio ou subpasta do GitHub Pages)
export default defineConfig({
  base: './',
  plugins: [react()],
});

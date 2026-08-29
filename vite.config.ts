import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/launch-line-digital/',
  build: {
    cssCodeSplit: false,
    target: 'es2020'
  }
});

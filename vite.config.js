import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // '/' para dominio propio; GitHub Pages usa '/QuartzMat_Code_Rebuild/'
  base: process.env.SITE_BASE || '/',
  plugins: [react()],
});

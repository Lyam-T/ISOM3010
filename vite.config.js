import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Replace 'oonie' with your GitHub repo name if different
  base: '/ISOM3010/',
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// host: '127.0.0.1' avoids the Windows "localhost resolves to IPv6" problem that shows "failed to load".
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { host: '127.0.0.1', port: 5173, open: true },
});

import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const hasProfilePhoto =
  fs.existsSync(path.resolve(__dirname, 'public/profile.png')) ||
  fs.existsSync(path.resolve(__dirname, 'public/profile.jpg'));

export default defineConfig({
  plugins: [react()],
  define: {
    __HAS_PROFILE_PHOTO__: JSON.stringify(hasProfilePhoto),
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});

import { defineConfig } from 'vite';

// Vite serves the game while you develop it.
export default defineConfig({
  base: './',
  server: {
    host: true, // lets your phone (on the same Wi-Fi) open the game
    port: 5174, // Crookbreaker uses 5173, so Mumbai Raid gets its own number
    strictPort: true,
  },
  build: { chunkSizeWarningLimit: 2000 },
});

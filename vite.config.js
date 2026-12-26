import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '#components': resolve(rootDir, 'src/components'),
      '#constants': resolve(rootDir, 'src/constants'),
      '#store': resolve(rootDir, 'src/store'),
      '#hoc': resolve(rootDir, 'src/hoc'),
      '#windows': resolve(rootDir, 'src/windows'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'gsap-vendor': ['gsap', '@gsap/react'],
          'pdf-vendor': ['react-pdf', 'pdfjs-dist'],
        },
      },
    },
  },
})

import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, rootDir, 'VITE_');

  return {
    base: env.VITE_BASE_PATH || '/',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '#components': resolve(rootDir, 'src/components'),
        '#constants': resolve(rootDir, 'src/constants'),
        '#store': resolve(rootDir, 'src/store'),
        '#hoc': resolve(rootDir, 'src/hoc'),
        '#windows': resolve(rootDir, 'src/windows'),
        '#lib': resolve(rootDir, 'src/lib'),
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
  };
});

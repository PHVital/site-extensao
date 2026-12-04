import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `base: "./"` gera referências relativas (./assets/...) nos três HTMLs,
// permitindo publicar na raiz de um domínio, em subdomínio ou em subpasta.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    target: 'es2020',
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        demanda: resolve(__dirname, 'demanda.html'),
        acoes: resolve(__dirname, 'acoes.html'),
      },
    },
  },
})

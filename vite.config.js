import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        portfolio: resolve(import.meta.dirname, 'portfolio/index.html'),
        zene: resolve(import.meta.dirname, 'zene/index.html'),
        notfound: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
  server: {
    host: '127.0.0.1',
    allowedHosts: ['raccoon.hu', 'www.raccoon.hu'],
  },
})


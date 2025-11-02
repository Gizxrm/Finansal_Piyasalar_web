import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/crypto': {
        target: 'https://api.coingecko.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/crypto/, '/api/v3'),
      },
      '/api/cryptopanic': {
        target: 'https://cryptopanic.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/cryptopanic/, '/api'),
      },
      '/api/rss': {
        target: 'https://api.rss2json.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/rss/, '/v1'),
      },
      '/api/gold': {
        target: 'https://www.goldapi.io',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api\/gold/, '/api'),
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq) => {
            proxyReq.setHeader('x-access-token', 'goldapi-3shmhrsmh9pznsg-io');
            proxyReq.setHeader('Content-Type', 'application/json');
          });
        }
      },
    }
  }
})


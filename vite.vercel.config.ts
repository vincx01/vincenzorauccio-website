import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Build statica per Vercel.
 *
 * Il progetto principale usa il plugin Cloudflare e produce anche il Worker
 * in `dist/portfolio`. Vercel ospita qui solo il client React: questa
 * configurazione separata evita di dipendere da workerd o da Wrangler durante
 * la build e lascia intatta la build Cloudflare (`bun run build`).
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist/vercel',
    emptyOutDir: true,
  },
  // Solo in sviluppo: inoltra le chiamate API al backend locale
  // (`bun run dev:api`). Non incide sulla build distribuita su Vercel.
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://127.0.0.1:8787' },
    },
  },
})

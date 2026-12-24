import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const rootDir = dirname(fileURLToPath(import.meta.url))

/**
 * GitHub Pages returns HTTP 404 for client routes unless a real file exists.
 * Copy the built SPA shell to dist/faq/index.html so /faq is served as 200 OK.
 * Unknown routes still fall through to public/404.html.
 *
 * CSP: keep the strict policy in index.html until GA4 / Meta Pixel /
 * Amazon Attribution IDs and an LGPD cookie banner are configured.
 * Then update script-src, connect-src and img-src for those vendors.
 */
function emitFaqIndexHtml() {
  return {
    name: 'emit-faq-index-html',
    apply: 'build',
    closeBundle() {
      const indexHtml = resolve(rootDir, 'dist/index.html')
      const faqDir = resolve(rootDir, 'dist/faq')
      if (!existsSync(indexHtml)) return
      mkdirSync(faqDir, { recursive: true })
      copyFileSync(indexHtml, resolve(faqDir, 'index.html'))
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue(), emitFaqIndexHtml()],
  base: '/',
})

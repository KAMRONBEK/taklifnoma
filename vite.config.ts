import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { config } from './src/config'

/** index.html dagi {{PLACEHOLDER}} larni src/config.ts dan to'ldiradi */
function htmlMeta() {
  const title = `${config.groom} & ${config.bride} | Taklifnoma`
  const description = `${config.groom} va ${config.bride}ning nikoh to'yi taklifnomasi. ${config.weddingDateText}, soat ${config.time} da ${config.venue} da sizni kutamiz.`
  const url = config.seo.siteUrl.replace(/\/$/, '')
  const values: Record<string, string> = {
    TITLE: title,
    DESCRIPTION: description,
    URL: url,
    IMAGE: url + config.seo.previewImage,
    THEME_COLOR: config.theme.beige,
  }
  return {
    name: 'html-meta',
    transformIndexHtml: {
      // vite:build-html dan oldin ishlashi kerak
      order: 'pre' as const,
      handler(html: string) {
        return html.replace(/\{\{([A-Z_]+)\}\}/g, (m, key: string) =>
          key in values ? values[key] : m,
        )
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), htmlMeta()],
  // GitHub Pages repo ichida turgani uchun SITE_BASE=/taklifnoma/ beriladi
  // (Netlify / Vercel / o'z domeningizda hech narsa berilmaydi — '/' bo'lib qoladi).
  base: process.env.SITE_BASE || '/',
})

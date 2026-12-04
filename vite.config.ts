import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site } from './src/config/site'

const bool = (value: string | undefined, fallback: boolean) =>
  value === undefined || value === '' ? fallback : value === 'true' || value === '1'

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Injeta no index.html as meta tags definidas em src/config/site.ts
 * e gera o robots.txt de acordo com o modo de indexação.
 */
function siteMeta(env: Record<string, string>): Plugin {
  const noindex = bool(env.VITE_NOINDEX, site.seo.noindex)
  const siteUrl = (env.VITE_SITE_URL || site.seo.siteUrl).replace(/\/$/, '')
  const { seo, theme } = site
  const ogImage = seo.ogImage.startsWith('http') ? seo.ogImage : `${siteUrl}${seo.ogImage}`

  const cssVars = Object.entries(theme.colors)
    .map(([k, v]) => `--brand-${k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}:${v}`)
    .join(';')

  const tags = [
    `<title>${escape(seo.title)}</title>`,
    `<meta name="description" content="${escape(seo.description)}" />`,
    `<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
    `<meta name="theme-color" content="${seo.themeColor}" />`,
    `<link rel="canonical" href="${siteUrl}/" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${seo.locale}" />`,
    `<meta property="og:site_name" content="${escape(site.name)}" />`,
    `<meta property="og:title" content="${escape(seo.title)}" />`,
    `<meta property="og:description" content="${escape(seo.description)}" />`,
    `<meta property="og:url" content="${siteUrl}/" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(seo.title)}" />`,
    `<meta name="twitter:description" content="${escape(seo.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<style>:root{${cssVars}}</style>`,
  ].join('\n    ')

  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      return html.replace('<!--site-meta-->', tags)
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: noindex
          ? 'User-agent: *\nDisallow: /\n'
          : `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
      if (!noindex) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}/</loc></url></urlset>\n`,
        })
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), tailwindcss(), siteMeta(env)],
    server: { host: true, port: 5173 },
    preview: { host: true, port: Number(process.env.PORT) || 4173, allowedHosts: true },
    build: { target: 'es2020', cssCodeSplit: false },
  }
})

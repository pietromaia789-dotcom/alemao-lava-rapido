import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { aboutImages, business, gallery, heroImage, services } from './src/config/business.ts'

const DAY_SCHEMA = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** Injeta título, descrição, Open Graph e dados estruturados a partir de src/config/business.ts */
function seoFromConfig(): Plugin {
  const site = business.siteUrl.replace(/\/$/, '')
  const abs = (p: string) => `${site}${p}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoWash',
    name: business.name,
    image: abs('/images/branding/social-share.jpg'),
    logo: abs('/images/logo/logo-alemao.png'),
    telephone: business.phone.e164,
    ...(site ? { url: site } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.zip,
      addressCountry: business.address.country,
    },
    areaServed: [business.address.neighborhood, business.address.city],
    hasMap: business.links.maps,
    openingHoursSpecification: Object.entries(business.hours as Record<string, { open: string; close: string }>).map(([d, p]) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DAY_SCHEMA[Number(d)],
      opens: p.open,
      closes: p.close,
    })),
  }
  const vars: Record<string, string> = {
    TITLE: business.seo.title,
    DESCRIPTION: business.seo.description,
    KEYWORDS: business.seo.keywords,
    SITE_NAME: business.name,
    OG_IMAGE: abs('/images/branding/social-share.jpg'),
    CANONICAL: site ? `<link rel="canonical" href="${site}/" />\n    <meta property="og:url" content="${site}/" />` : '',
    JSON_LD: JSON.stringify(jsonLd),
  }
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return {
    name: 'seo-from-config',
    /** Aviso no build de produção: lembra o que ainda precisa de autorização antes de publicar */
    buildStart() {
      const imgs = [heroImage.source, aboutImages.main.source, aboutImages.secondary.source, ...services.map((s) => s.source), ...gallery.map((g) => g.source)]
      const auth = imgs.filter((i) => i.rights === 'autorizacao-pendente').length
      const origin = imgs.filter((i) => i.rights === 'origem-a-confirmar').length
      const svc = services.filter((s) => !s.confirmed).length
      if (auth || origin || svc || !site)
        this.warn(
          `PENDÊNCIAS ANTES DE PUBLICAR: ${auth} fotos sem autorização · ${origin} imagens de origem a confirmar · ` +
            `${svc} serviços a confirmar · logo (frase/ano) a confirmar${site ? '' : ' · domínio não definido'}. Detalhes: npm run pendencias`,
        )
    },
    transformIndexHtml(html) {
      return html.replace(/\{\{(\w+)\}\}/g, (_, k: string) =>
        k === 'JSON_LD' || k === 'CANONICAL' ? vars[k] : esc(vars[k] ?? ''),
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFromConfig()],
  build: {
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion-')) return 'motion'
          if (id.includes('node_modules/react')) return 'react'
        },
      },
    },
  },
})

/**
 * Lista a situação de direitos de todas as imagens do site e as pendências do proprietário.
 * Uso: npm run pendencias
 */
import { aboutImages, business, gallery, heroImage, services } from '../src/config/business.ts'

const rows = [
  { local: 'Abertura (hero)', src: heroImage.src, ...heroImage.source },
  { local: 'Sobre (principal)', src: aboutImages.main.src, ...aboutImages.main.source },
  { local: 'Sobre (secundária)', src: aboutImages.secondary.src, ...aboutImages.secondary.source },
  ...services.map((s) => ({ local: `Serviço: ${s.title}`, src: s.image, ...s.source })),
  ...gallery.map((g) => ({ local: `Galeria: ${g.title}`, src: g.src, ...g.source })),
]
const label = { 'autorizacao-pendente': '⛔ AUTORIZAÇÃO PENDENTE', 'origem-a-confirmar': '⚠️ ORIGEM A CONFIRMAR', 'licenca-livre': '✅ licença livre' }
console.log('\nIMAGENS\n')
for (const r of rows) console.log(`${label[r.rights].padEnd(26)} ${r.local.padEnd(34)} ${r.src}\n${' '.repeat(27)}${r.origin}`)

const pend = rows.filter((r) => r.rights !== 'licenca-livre').length
const svc = services.filter((s) => !s.confirmed).length
console.log(`\nRESUMO: ${pend} imagens dependem do proprietário · ${svc} serviços a confirmar`)
console.log(`Logo: frase "${business.brand.logoTagline}" e ano "${business.brand.since}" a confirmar`)
console.log(`Domínio (siteUrl): ${business.siteUrl || 'não definido'}\n`)

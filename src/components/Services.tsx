import { m } from 'framer-motion'
import { Armchair, ArrowUpRight, Droplets, Gem, ShieldCheck, Sparkles, SprayCan, type LucideIcon } from 'lucide-react'
import { services, type ServiceItem } from '../config/business'
import { whatsappLink } from '../lib/whatsapp'
import { WhatsAppIcon } from './icons'
import { PhotoTag, Picture, Reveal, SectionHeading } from './ui'

const icons: Record<ServiceItem['icon'], LucideIcon> = {
  droplets: Droplets,
  armchair: Armchair,
  spray: SprayCan,
  sparkles: Sparkles,
  gem: Gem,
  shield: ShieldCheck,
}

/** Layout em mosaico: card largo (2 colunas) nas posições 0 e 5. */
const spans = ['lg:col-span-2', '', '', '', '', 'lg:col-span-2']

function ServiceCard({ s, index }: { s: ServiceItem; index: number }) {
  const Icon = icons[s.icon]
  const wide = spans[index]?.includes('col-span-2')
  return (
    <Reveal delay={(index % 3) * 0.08} className={`${spans[index] ?? ''} h-full`}>
      <m.a
        href={whatsappLink(`Olá! Conheci o Alemão Lava Rápido pelo site e gostaria de saber mais sobre: ${s.title}.`)}
        target="_blank"
        rel="noopener noreferrer"
        whileHover="hover"
        className="group relative flex h-full min-h-[25rem] flex-col justify-end overflow-hidden rounded-[1.5rem] border border-line bg-ink-2 sm:min-h-[27rem]"
        aria-label={`${s.title} — consultar pelo WhatsApp`}
      >
        <m.div
          className="absolute inset-0"
          variants={{ hover: { scale: 1.06 } }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Picture
            src={s.image}
            alt={s.imageAlt}
            sizes={wide ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
            className="block h-full w-full"
            imgClassName="h-full w-full object-cover opacity-75 transition-opacity duration-700 group-hover:opacity-95"
            style={s.imagePosition ? { objectPosition: s.imagePosition } : undefined}
          />
        </m.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/5" />
        <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100 light-bar" />

        <div className="absolute top-5 right-5 left-5 flex items-start justify-between">
          <span className="font-display text-sm font-semibold tracking-[0.3em] text-white/50">0{index + 1}</span>
          <PhotoTag real={!s.illustrative} />
        </div>

        <div className="relative p-6 sm:p-8">
          <span className="grid h-12 w-12 place-items-center rounded-xl border border-electric/40 bg-electric/15 text-electric backdrop-blur-md transition group-hover:bg-electric group-hover:text-white group-hover:shadow-[0_0_30px_rgba(8,123,255,0.6)]">
            <Icon className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <h3 className="display mt-5 text-3xl sm:text-4xl">{s.title}</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70 sm:text-[0.95rem]">{s.description}</p>
          <span className="mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.2em] text-electric uppercase">
            Consultar
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </m.a>
    </Reveal>
  )
}

export function Services() {
  return (
    <section id="servicos" className="relative bg-ink py-24 sm:py-32 lg:py-40">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="01"
            label="Serviços"
            title={
              <>
                Cuidado completo,
                <br />
                <span className="text-electric">dentro e fora.</span>
              </>
            }
          />
          <Reveal delay={0.2} className="max-w-sm">
            <p className="text-mist">
              Do brilho da pintura ao conforto do interior. Consulte disponibilidade e valores diretamente pelo WhatsApp.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.id} s={s} index={i} />
          ))}
          <Reveal delay={0.16} className="h-full sm:col-span-2 lg:col-span-1">
            <div className="relative flex h-full flex-col items-start justify-between gap-8 overflow-hidden rounded-[1.5rem] border border-electric/25 bg-gradient-to-br from-royal/35 via-ink-2 to-ink-2 p-7 sm:p-8 lg:min-h-[27rem]">
              <div className="light-bar absolute inset-x-8 top-0 h-px" />
              <div>
                <h3 className="display text-3xl sm:text-4xl">Não encontrou o que procura?</h3>
                <p className="mt-3 text-mist">Fale com a nossa equipe e conte o que o seu carro precisa.</p>
              </div>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 shrink-0 items-center gap-3 rounded-full bg-white px-7 font-display text-base font-bold tracking-[0.16em] text-ink uppercase transition hover:bg-electric hover:text-white"
              >
                <WhatsAppIcon className="h-5 w-5" /> Falar no WhatsApp
              </a>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  )
}

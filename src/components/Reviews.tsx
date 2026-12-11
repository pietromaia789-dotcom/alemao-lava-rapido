import { m } from 'framer-motion'
import { ArrowUpRight, Quote } from 'lucide-react'
import { business } from '../config/business'
import { GoogleIcon } from './icons'
import { Reveal, SectionHeading, Stars } from './ui'

export function Reviews() {
  const { rating, testimonials, links } = business
  return (
    <section id="avaliacoes" className="relative overflow-hidden bg-ink py-24 sm:py-32 lg:py-40">
      <div className="absolute -bottom-40 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-royal/20 blur-[160px]" aria-hidden />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading
              index="04"
              label="Avaliações"
              title={
                <>
                  Quem confia, <span className="text-electric">recomenda.</span>
                </>
              }
            />
            <Reveal delay={0.2} className="mt-10">
              <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-ink-2 p-8">
                <div className="light-bar absolute inset-x-8 top-0 h-px" />
                <div className="flex items-center gap-3 text-sm text-mist">
                  <GoogleIcon className="h-5 w-5" /> Avaliações no Google
                </div>
                <div className="mt-5 flex items-end gap-4">
                  <span className="font-display text-[6.5rem] leading-[0.8] font-bold">
                    {rating.value.toLocaleString('pt-BR', { minimumFractionDigits: 1 })}
                  </span>
                  <span className="pb-2">
                    <Stars value={rating.value} className="h-6 w-6" />
                    <span className="mt-2 block text-sm text-mist">{rating.count} avaliações</span>
                  </span>
                </div>
                <a
                  href={links.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex min-h-11 items-center gap-2 font-display text-sm font-semibold tracking-[0.2em] text-electric uppercase"
                >
                  Ver no Google
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>
          </div>

          <ul className="grid content-center gap-5 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <m.li
                key={t}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-line bg-gradient-to-b from-ink-3 to-ink-2 p-8 transition-colors hover:border-electric/40 ${
                  i === 0 ? 'md:col-span-2' : ''
                }`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
              >
                <Quote className="absolute -top-2 right-6 h-24 w-24 text-white/[0.04] transition-colors group-hover:text-electric/10" />
                <blockquote>
                  <p className={`leading-snug text-white/90 ${i === 0 ? 'font-display text-3xl font-semibold sm:text-4xl' : 'text-lg'}`}>
                    “{t}”
                  </p>
                </blockquote>
                <div className="mt-8 flex items-center gap-3 border-t border-line pt-5 text-sm text-mist">
                  <GoogleIcon className="h-4 w-4" />
                  Cliente · avaliação no Google
                </div>
              </m.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

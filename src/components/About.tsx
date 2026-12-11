import { m, useScroll, useTransform } from 'framer-motion'
import { Clock, Gauge, ShieldCheck } from 'lucide-react'
import { useRef } from 'react'
import { aboutImages, business } from '../config/business'
import { PhotoTag, Picture, Reveal, SectionHeading } from './ui'

const pillars = [
  { icon: ShieldCheck, title: 'Qualidade', text: 'Atenção a cada superfície, do acabamento à pintura.' },
  { icon: Gauge, title: 'Agilidade', text: 'Praticidade para você seguir o seu dia sem complicação.' },
  { icon: Clock, title: 'Cuidado', text: 'Seu veículo tratado com o respeito que ele merece.' },
]

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yMain = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])
  const ySecondary = useTransform(scrollYProgress, [0, 1], ['22%', '-18%'])

  return (
    <section id="sobre" className="relative overflow-hidden bg-ink py-24 sm:py-32 lg:py-40">
      <div className="absolute top-1/3 -right-40 h-[30rem] w-[30rem] rounded-full bg-royal/15 blur-[140px]" aria-hidden />
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            index="02"
            label="Sobre o Alemão"
            title={
              <>
                Seu carro merece <span className="text-electric">um cuidado</span> especial.
              </>
            }
          >
            No {business.shortName}, cada veículo recebe atenção e cuidado. Trabalhamos para oferecer qualidade,
            praticidade e uma experiência diferenciada em estética automotiva.
          </SectionHeading>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.1 * i} className="bg-ink-2 p-6">
                <p.icon className="h-6 w-6 text-electric" strokeWidth={1.5} />
                <h3 className="mt-4 font-display text-xl font-bold tracking-[0.12em] uppercase">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{p.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
            <div>
              <p className="font-display text-5xl font-bold">
                {business.rating.value.toLocaleString('pt-BR')}
                <span className="ml-1 text-2xl text-sun">★</span>
              </p>
              <p className="mt-1 text-xs tracking-[0.2em] text-mist uppercase">Nota no Google</p>
            </div>
            <div className="h-12 w-px bg-line" />
            <div>
              <p className="font-display text-5xl font-bold">{business.rating.count}</p>
              <p className="mt-1 text-xs tracking-[0.2em] text-mist uppercase">Avaliações</p>
            </div>
            <div className="h-12 w-px bg-line" />
            <div>
              <p className="font-display text-5xl font-bold">8h–18h</p>
              <p className="mt-1 text-xs tracking-[0.2em] text-mist uppercase">Segunda a sexta</p>
            </div>
          </Reveal>
        </div>

        <div ref={ref} className="relative pb-16 sm:pb-24 lg:pb-0">
          <m.figure style={{ y: yMain }} className="relative overflow-hidden rounded-[1.75rem] border border-line">
            <Picture
              src={aboutImages.main.src}
              alt={aboutImages.main.alt}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="block"
              imgClassName="aspect-[4/3.4] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <figcaption className="absolute top-4 left-4"><PhotoTag real /></figcaption>
          </m.figure>
          <m.figure
            style={{ y: ySecondary }}
            className="absolute -bottom-2 -left-2 w-[52%] overflow-hidden rounded-[1.25rem] border-4 border-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:-left-10"
          >
            <Picture
              src={aboutImages.secondary.src}
              alt={aboutImages.secondary.alt}
              sizes="(min-width: 1024px) 28vw, 52vw"
              className="block"
              imgClassName="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="absolute bottom-3 left-3"><PhotoTag real /></figcaption>
          </m.figure>
          <div className="light-bar absolute -right-4 bottom-8 hidden h-[2px] w-40 lg:block" aria-hidden />
        </div>
      </div>
    </section>
  )
}

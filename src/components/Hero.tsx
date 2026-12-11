import { m, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react'
import { useRef } from 'react'
import { business, heroImage } from '../config/business'
import { whatsappLink } from '../lib/whatsapp'
import { WhatsAppIcon } from './icons'
import { OpenBadge } from './OpenBadge'
import { Picture, PhotoTag, Stars } from './ui'

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      id="inicio"
      ref={ref}
      aria-label="Apresentação"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Fotografia com parallax + zoom lento */}
      <m.div className="absolute inset-0 -z-20" style={{ y: imgY }}>
        <m.div
          className="h-full w-full"
          initial={{ scale: 1.18, opacity: 0 }}
          animate={{ scale: 1.04, opacity: 1 }}
          transition={{ duration: 2.4, ease }}
        >
          <Picture
            src={heroImage.src}
            alt={heroImage.alt}
            priority
            className="block h-full w-full"
            imgClassName="h-full w-full object-cover object-[62%_50%] md:object-center"
          />
        </m.div>
      </m.div>

      {/* Gradientes cinematográficos */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/10 md:from-ink md:via-ink/75" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      <div className="absolute -top-40 -left-40 -z-10 h-[38rem] w-[38rem] rounded-full bg-royal/25 blur-[140px]" />

      {/* Faixas de luz LED */}
      <m.div
        aria-hidden
        className="light-bar absolute top-[17%] left-0 hidden h-[2px] w-[42%] origin-left md:block"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.9 }}
        transition={{ duration: 1.6, delay: 0.5, ease }}
      />
      <m.div
        aria-hidden
        className="light-bar absolute right-0 bottom-[30%] hidden h-[2px] w-[22%] origin-right md:block"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.55 }}
        transition={{ duration: 1.6, delay: 0.9, ease }}
      />

      <m.div
        style={{ y: textY, opacity: fade }}
        className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 pt-32 pb-16 sm:px-8 md:pt-36"
      >
        <m.p
          className="eyebrow"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
        >
          Estética automotiva<span className="hidden sm:inline"> · Indianópolis, SP</span>
        </m.p>

        <h1 className="display mt-6 text-[4.4rem] leading-[0.84] sm:text-[7rem] lg:text-[9.5rem] xl:text-[11rem]">
          <span className="block overflow-hidden pb-1">
            <m.span
              className="block"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.45, ease }}
            >
              Alemão
            </m.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <m.span
              className="relative block bg-gradient-to-r from-electric via-[#5fb0ff] to-white bg-clip-text text-transparent"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.6, ease }}
            >
              Lava Rápido
            </m.span>
          </span>
        </h1>

        <m.p
          className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease }}
        >
          Seu carro sempre impecável. <span className="text-white">Qualidade e agilidade em cada detalhe.</span>
        </m.p>

        <m.div
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease }}
        >
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex min-h-14 items-center justify-center gap-3 overflow-hidden rounded-full bg-electric px-8 font-display text-lg font-bold tracking-[0.16em] uppercase shadow-[0_0_50px_-5px_rgba(8,123,255,0.7)] transition hover:bg-[#2a8dff] hover:shadow-[0_0_70px_0_rgba(8,123,255,0.8)]"
          >
            <span aria-hidden className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            <WhatsAppIcon className="h-5 w-5" />
            Agende seu horário
          </a>
          <a
            href="#servicos"
            className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/25 bg-white/5 px-8 font-display text-lg font-semibold tracking-[0.16em] uppercase backdrop-blur-md transition hover:border-white hover:bg-white hover:text-ink"
          >
            Conheça nossos serviços
            <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </a>
        </m.div>
      </m.div>

      {/* Barra de informações */}
      <m.div
        className="relative border-t border-white/10 bg-ink/40 backdrop-blur-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.3, ease }}
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-y-4 px-5 py-5 sm:px-8 md:grid-cols-4 md:items-center">
          <a href="#avaliacoes" className="flex items-center gap-3">
            <span className="font-display text-3xl font-bold">{business.rating.value.toLocaleString('pt-BR')}</span>
            <span className="flex flex-col gap-1">
              <Stars value={business.rating.value} className="h-3.5 w-3.5" />
              <span className="text-xs text-mist">{business.rating.count} avaliações no Google</span>
            </span>
          </a>
          <div className="flex justify-end md:justify-start">
            <OpenBadge compact />
          </div>
          <a
            href={business.links.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 flex min-h-11 items-center gap-2 text-sm text-mist transition hover:text-white md:col-span-1"
          >
            <MapPin className="h-4 w-4 shrink-0 text-electric" />
            {business.address.street} · {business.address.neighborhood}
          </a>
          <div className="hidden items-center justify-end gap-4 md:flex">
            <PhotoTag real={false} />
            <a href="#servicos" aria-label="Rolar para serviços" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:border-electric">
              <m.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
                <ArrowDown className="h-4 w-4" />
              </m.span>
            </a>
          </div>
        </div>
      </m.div>
    </section>
  )
}

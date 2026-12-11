import { AnimatePresence, m } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { gallery, type GalleryItem } from '../config/business'
import { PhotoTag, Picture, Reveal, SectionHeading } from './ui'

const shapeClass: Record<GalleryItem['shape'], string> = {
  wide: 'sm:col-span-2 aspect-[4/3] sm:aspect-auto',
  tall: 'sm:row-span-2 aspect-[4/3] sm:aspect-auto',
  square: 'aspect-[4/3] sm:aspect-auto',
}

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)

  return (
    <section id="galeria" className="relative bg-ink-2 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            label="Galeria"
            title={
              <>
                Brilho que <span className="text-electric">se vê.</span>
              </>
            }
          >
            Fotos reais de veículos no nosso espaço, em Indianópolis.
          </SectionHeading>
          <Reveal delay={0.2}>
            <p className="flex items-center gap-3 text-sm text-mist">
              <PhotoTag real /> Todas as fotos desta galeria são do estabelecimento.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:auto-rows-[15rem] lg:auto-rows-[19rem] lg:grid-cols-4">
          {gallery.map((g, i) => (
            <m.button
              key={g.src}
              type="button"
              onClick={() => setIndex(i)}
              className={`group relative overflow-hidden rounded-2xl border border-line bg-ink text-left ${shapeClass[g.shape]} ${
                i === 0 ? 'lg:row-span-2' : ''
              } ${i === gallery.length - 1 && gallery.length === 7 ? 'sm:col-span-3 sm:aspect-auto lg:col-span-1' : ''}`}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, delay: (i % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
              aria-label={`Ampliar foto: ${g.title}`}
            >
              <Picture
                src={g.src}
                alt={g.alt}
                sizes="(min-width: 1024px) 50vw, (min-width: 640px) 66vw, 100vw"
                className="block h-full w-full"
                imgClassName="h-full w-full object-cover transition duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-80 transition group-hover:opacity-100" />
              <div className="absolute inset-0 ring-0 ring-electric/0 transition group-hover:ring-2 group-hover:ring-electric/60 rounded-2xl" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <p className="font-display text-[0.7rem] font-semibold tracking-[0.3em] text-sun uppercase">Foto real</p>
                  <p className="display mt-1 text-2xl">{g.title}</p>
                </div>
                <span className="grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white/10 opacity-0 backdrop-blur-md transition group-hover:translate-y-0 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
            </m.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null && <Lightbox index={index} setIndex={setIndex} />}
      </AnimatePresence>
    </section>
  )
}

function Lightbox({ index, setIndex }: { index: number; setIndex: (i: number | null) => void }) {
  const [dir, setDir] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const item = gallery[index]

  const go = useCallback(
    (d: number) => {
      setDir(d)
      setIndex((index + d + gallery.length) % gallery.length)
    },
    [index, setIndex],
  )

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      prevFocus?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, setIndex])

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label={`Galeria: ${item.title}`}
      className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={() => setIndex(null)}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="font-display text-sm font-semibold tracking-[0.3em] text-mist">
          {String(index + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={() => setIndex(null)}
          className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition hover:border-electric hover:bg-electric"
          aria-label="Fechar galeria"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4 sm:px-20"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
          touchX.current = null
        }}
      >
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <m.figure
            key={item.src}
            custom={dir}
            className="relative max-h-full max-w-6xl"
            onClick={(e) => e.stopPropagation()}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 80, scale: 0.97 }),
              center: { opacity: 1, x: 0, scale: 1 },
              exit: (d: number) => ({ opacity: 0, x: d * -80, scale: 0.97 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Picture
              src={item.src}
              alt={item.alt}
              small={false}
              className="block"
              imgClassName="max-h-[72vh] w-auto rounded-xl object-contain shadow-[0_40px_120px_-20px_rgba(8,123,255,0.35)]"
            />
            <figcaption className="mt-4 flex items-center justify-between gap-4">
              <span className="display text-2xl">{item.title}</span>
              <PhotoTag real={item.real} />
            </figcaption>
          </m.figure>
        </AnimatePresence>

        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); go(-1) }}
          className="absolute left-3 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-ink/60 backdrop-blur transition hover:border-electric hover:bg-electric sm:left-6"
          aria-label="Foto anterior"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); go(1) }}
          className="absolute right-3 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-ink/60 backdrop-blur transition hover:border-electric hover:bg-electric sm:right-6"
          aria-label="Próxima foto"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="overflow-x-auto px-5 py-5" onClick={(e) => e.stopPropagation()}>
        <div className="mx-auto flex w-max gap-2">
        {gallery.map((g, i) => (
          <button
            key={g.src}
            type="button"
            onClick={() => { setDir(i > index ? 1 : -1); setIndex(i) }}
            className={`h-12 w-16 shrink-0 overflow-hidden rounded-md border-2 transition ${i === index ? 'border-electric' : 'border-transparent opacity-50 hover:opacity-100'}`}
            aria-label={`Ver ${g.title}`}
            aria-current={i === index ? 'true' : undefined}
          >
            <img src={`${g.src}-sm.webp`} alt="" className="h-full w-full object-cover" loading="lazy" />
          </button>
        ))}
        </div>
      </div>
    </m.div>
  )
}

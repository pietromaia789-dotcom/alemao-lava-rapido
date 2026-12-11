import { m, type HTMLMotionProps } from 'framer-motion'
import type { ImgHTMLAttributes, ReactNode } from 'react'
import { Star } from 'lucide-react'

const ease = [0.16, 1, 0.3, 1] as const

/** Elemento que surge suavemente ao entrar na tela. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<'div'>) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </m.div>
  )
}

/** Imagem responsiva com WebP + JPG e versão reduzida para telas pequenas. */
export function Picture({
  src,
  alt,
  sizes = '100vw',
  small = true,
  className,
  imgClassName,
  priority = false,
  ...rest
}: {
  src: string // caminho sem extensão
  alt: string
  sizes?: string
  small?: boolean
  className?: string
  imgClassName?: string
  priority?: boolean
} & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'sizes'>) {
  const smW = src.includes('/hero/') ? 1080 : 720
  const set = (ext: string) => (small ? `${src}-sm.${ext} ${smW}w, ${src}.${ext} 1920w` : `${src}.${ext}`)
  return (
    <picture className={className}>
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`${src}.jpg`}
        srcSet={set('jpg')}
        sizes={sizes}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={imgClassName}
        {...rest}
      />
    </picture>
  )
}

export function SectionHeading({
  index,
  label,
  title,
  children,
  align = 'left',
}: {
  index: string
  label: string
  title: ReactNode
  children?: ReactNode
  align?: 'left' | 'center'
}) {
  const center = align === 'center'
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <Reveal>
        <p className={`eyebrow ${center ? 'justify-center' : ''}`}>
          <span className="text-white/40">{index}</span> {label}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="display mt-5 text-[2.6rem] sm:text-6xl lg:text-[4.6rem]">{title}</h2>
      </Reveal>
      {children && (
        <Reveal delay={0.16}>
          <div className={`mt-6 text-base leading-relaxed text-mist sm:text-lg ${center ? 'mx-auto max-w-2xl' : 'max-w-xl'}`}>
            {children}
          </div>
        </Reveal>
      )}
    </div>
  )
}

/** Estrelas com preenchimento parcial (ex.: 4,8). */
export function Stars({ value, className = 'h-5 w-5' }: { value: number; className?: string }) {
  return (
    <span className="flex items-center gap-1" role="img" aria-label={`${value.toLocaleString('pt-BR')} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, value - i))
        return (
          <span key={i} className="relative inline-block">
            <Star className={`${className} text-white/15`} fill="currentColor" strokeWidth={0} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className={`${className} text-sun`} fill="currentColor" strokeWidth={0} />
            </span>
          </span>
        )
      })}
    </span>
  )
}

/** Selo que identifica a natureza da imagem. */
export function PhotoTag({ real }: { real: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.14em] uppercase backdrop-blur-md ${
        real ? 'border-sun/40 bg-black/50 text-sun' : 'border-white/15 bg-black/40 text-white/70'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${real ? 'bg-sun' : 'bg-white/60'}`} />
      {real ? 'Foto real' : 'Imagem ilustrativa'}
    </span>
  )
}

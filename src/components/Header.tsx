import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X, MapPin, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { business, navItems } from '../config/business'
import { useActiveSection } from '../hooks/useActiveSection'
import { telLink, whatsappLink } from '../lib/whatsapp'
import { WhatsAppIcon } from './icons'
import { Logo } from './Logo'

const ids = navItems.map((n) => n.id)

export function Header() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled || open
            ? 'border-b border-line bg-ink/80 py-3 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#inicio" aria-label={`${business.shortName} — voltar ao início`} onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={`relative px-4 py-2 font-display text-[0.95rem] font-semibold tracking-[0.18em] uppercase transition-colors ${
                      active === item.id ? 'text-white' : 'text-white/55 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {active === item.id && (
                      <m.span
                        layoutId="nav-underline"
                        className="light-bar absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2.5 rounded-full border border-electric/50 bg-electric/10 px-5 py-2.5 font-display text-sm font-semibold tracking-[0.16em] uppercase transition hover:border-electric hover:bg-electric hover:shadow-[0_0_30px_rgba(8,123,255,0.55)] sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/5 backdrop-blur lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={open ? 'x' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </m.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="fixed inset-0 top-0 -z-10 flex flex-col overflow-y-auto bg-ink/97 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="light-bar pointer-events-none absolute top-24 right-6 left-6 h-px opacity-60" />
            <nav aria-label="Menu móvel">
              <ul className="space-y-1">
                {navItems.map((item, i) => (
                  <m.li
                    key={item.id}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 py-2.5"
                    >
                      <span className="font-display text-sm font-semibold tracking-widest text-electric">
                        0{i + 1}
                      </span>
                      <span
                        className={`display text-5xl transition-colors ${
                          active === item.id ? 'text-white' : 'text-white/45 group-hover:text-white'
                        }`}
                      >
                        {item.label}
                      </span>
                    </a>
                  </m.li>
                ))}
              </ul>
            </nav>
            <m.div
              className="mt-auto space-y-3 pt-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center justify-center gap-3 rounded-full bg-electric font-display text-lg font-bold tracking-[0.16em] uppercase shadow-[0_0_40px_rgba(8,123,255,0.45)]"
              >
                <WhatsAppIcon className="h-5 w-5" /> Agendar pelo WhatsApp
              </a>
              <div className="flex flex-col gap-2 pt-3 text-sm text-mist">
                <a href={telLink} className="flex items-center gap-2"><Phone className="h-4 w-4 text-electric" /> {business.phone.display}</a>
                <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-electric" /> {business.address.street} · {business.address.neighborhood}</span>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}

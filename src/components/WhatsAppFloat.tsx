import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { whatsappLink } from '../lib/whatsapp'
import { WhatsAppIcon } from './icons'

export function WhatsAppFloat() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > 500))
  return (
    <AnimatePresence>
      {show && (
        <m.a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar no WhatsApp"
          className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 sm:right-8 sm:bottom-8"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        >
          <span className="pointer-events-none hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink opacity-0 shadow-xl transition group-hover:translate-x-0 group-hover:opacity-100 md:block">
            Agende pelo WhatsApp
          </span>
          <span className="relative grid h-15 w-15 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_40px_-5px_rgba(37,211,102,0.6)]">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" />
            <WhatsAppIcon className="relative h-7 w-7" />
          </span>
        </m.a>
      )}
    </AnimatePresence>
  )
}

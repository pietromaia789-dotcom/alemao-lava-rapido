import { business, navItems } from '../config/business'
import { formatHour } from '../lib/hours'
import { telLink, whatsappLink } from '../lib/whatsapp'
import { WhatsAppIcon } from './icons'
import { Logo } from './Logo'

export function Footer() {
  const weekday = business.hours[1]
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <div className="light-bar absolute inset-x-0 top-0 h-px opacity-50" />
      <div className="mx-auto max-w-[1400px] px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#inicio" aria-label="Voltar ao início"><Logo /></a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-mist">
              Lavagem e estética automotiva em Indianópolis, São Paulo. Qualidade e agilidade em cada detalhe.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-electric px-6 font-display text-sm font-bold tracking-[0.16em] uppercase transition hover:bg-[#2a8dff]"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
          </div>

          <nav aria-label="Rodapé">
            <h3 className="font-display text-sm font-semibold tracking-[0.28em] text-white/40 uppercase">Navegação</h3>
            <ul className="mt-3 space-y-0.5">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="inline-flex min-h-10 items-center text-sm text-mist transition hover:text-white">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.28em] text-white/40 uppercase">Contato</h3>
            <address className="mt-5 space-y-3 text-sm leading-relaxed not-italic text-mist">
              <a href={business.links.maps} target="_blank" rel="noopener noreferrer" className="block transition hover:text-white">
                {business.address.street}
                <br />
                {business.address.neighborhood}, {business.address.city} - {business.address.state}
                <br />
                {business.address.zip}
              </a>
              <a href={telLink} className="flex min-h-11 items-center transition hover:text-white">{business.phone.display}</a>
            </address>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.28em] text-white/40 uppercase">Horários</h3>
            <ul className="mt-5 space-y-3 text-sm text-mist">
              <li className="flex justify-between gap-4"><span>Segunda a sexta</span><span className="text-white">{weekday ? `${formatHour(weekday.open)} às ${formatHour(weekday.close)}` : '—'}</span></li>
              <li className="flex justify-between gap-4"><span>Sábado</span><span>Fechado</span></li>
              <li className="flex justify-between gap-4"><span>Domingo</span><span>Fechado</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-20 overflow-hidden pt-[0.2em]" aria-hidden>
          <p className="display text-center text-[17vw] leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] lg:text-[13rem]">
            Alemão
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-line pt-8 pb-16 text-xs text-mist/70 sm:flex-row sm:pr-24 sm:pb-0">
          <p>© {year} {business.name}. Todos os direitos reservados.</p>
          <p>Imagens marcadas como ilustrativas não retratam veículos atendidos.</p>
        </div>
      </div>
    </footer>
  )
}

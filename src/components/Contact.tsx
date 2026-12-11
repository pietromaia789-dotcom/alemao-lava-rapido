import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { business, dayNames, weekOrder } from '../config/business'
import { useOpenStatus } from '../hooks/useOpenStatus'
import { formatHour } from '../lib/hours'
import { telLink, whatsappLink } from '../lib/whatsapp'
import { WhatsAppIcon } from './icons'
import { OpenBadge } from './OpenBadge'
import { Reveal, SectionHeading, Stars } from './ui'

export function OpeningHours() {
  const { now } = useOpenStatus()
  return (
    <ul className="divide-y divide-line">
      {weekOrder.map((d) => {
        const p = business.hours[d]
        const today = d === now.day
        return (
          <li
            key={d}
            className={`relative flex items-center justify-between py-3 text-sm ${today ? 'text-white' : 'text-mist'}`}
            aria-current={today ? 'date' : undefined}
          >
            {today && <span className="light-bar absolute top-1/2 -left-5 h-5 w-[3px] -translate-y-1/2 rounded-full sm:-left-8" />}
            <span className={`flex items-center gap-2 ${today ? 'font-semibold' : ''}`}>
              {dayNames[d]}
              {today && <span className="rounded-full bg-electric/20 px-2 py-0.5 text-[0.62rem] font-bold tracking-[0.14em] text-electric uppercase">Hoje</span>}
            </span>
            <span className={today ? 'font-semibold' : ''}>
              {p ? `${formatHour(p.open)} às ${formatHour(p.close)}` : 'Fechado'}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

export function Contact() {
  const { address, phone, rating, links } = business
  return (
    <section id="contato" className="relative overflow-hidden bg-ink-2 py-24 sm:py-32 lg:py-40">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          index="05"
          label="Contato"
          title={
            <>
              Seu carro merece
              <br />
              <span className="text-electric">esse cuidado.</span>
            </>
          }
        >
          Agende pelo WhatsApp ou venha nos visitar em Indianópolis, São Paulo.
        </SectionHeading>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_1.15fr]">
          <div className="grid gap-5">
            <Reveal className="rounded-[1.5rem] border border-line bg-ink p-6 sm:p-8">
              <p className="font-display text-sm font-semibold tracking-[0.24em] text-mist uppercase">{business.name}</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div className="flex gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-electric" />
                  <address className="text-sm leading-relaxed not-italic text-white/85">
                    {address.street}
                    <br />
                    {address.neighborhood}, {address.city} - {address.state}
                    <br />
                    CEP {address.zip}
                  </address>
                </div>
                <div className="space-y-4">
                  <a href={telLink} className="flex min-h-11 items-center gap-4 text-sm text-white/85 transition hover:text-white">
                    <Phone className="h-5 w-5 shrink-0 text-electric" /> {phone.display}
                  </a>
                  <a href="#avaliacoes" className="flex min-h-11 items-center gap-4 text-sm text-white/85">
                    <Stars value={rating.value} className="h-4 w-4" />
                    {rating.value.toLocaleString('pt-BR')} · {rating.count} avaliações
                  </a>
                </div>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-electric px-6 font-display text-base font-bold tracking-[0.14em] uppercase shadow-[0_0_40px_-5px_rgba(8,123,255,0.6)] transition hover:bg-[#2a8dff]"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Chamar no WhatsApp
                </a>
                <a
                  href={links.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/20 px-6 font-display text-base font-semibold tracking-[0.14em] uppercase transition hover:border-white hover:bg-white hover:text-ink"
                >
                  <Navigation className="h-5 w-5" /> Como chegar
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="rounded-[1.5rem] border border-line bg-ink p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="flex items-center gap-3 font-display text-xl font-bold tracking-[0.14em] uppercase">
                  <Clock className="h-5 w-5 text-electric" /> Horários
                </h3>
                <OpenBadge />
              </div>
              <div className="mt-5">
                <OpeningHours />
              </div>
              <p className="mt-4 text-xs text-mist/70">Horário de Brasília (São Paulo).</p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="relative min-h-[24rem] overflow-hidden rounded-[1.5rem] border border-line bg-ink lg:min-h-full">
            <iframe
              title={`Mapa: ${business.name}, ${business.fullAddress}`}
              src={links.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.65)_brightness(0.95)_contrast(0.95)]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[1.5rem] ring-1 ring-inset ring-white/10" />
            <a
              href={links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3 right-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink/85 px-4 py-2.5 text-sm font-semibold backdrop-blur-md transition hover:bg-electric"
            >
              <MapPin className="h-4 w-4 text-sun" /> Abrir no Google Maps
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

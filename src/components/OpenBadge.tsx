import { dayNames } from '../config/business'
import { useOpenStatus } from '../hooks/useOpenStatus'
import { formatHour } from '../lib/hours'

/** Indicador dinâmico "Aberto agora / Fechado agora" (fuso America/Sao_Paulo). */
export function OpenBadge({ compact = false }: { compact?: boolean }) {
  const { now, status } = useOpenStatus()
  let detail = ''
  if (status.open) detail = `Fecha às ${formatHour(status.closesAt)}`
  else if (status.nextOpen) {
    const { day, time } = status.nextOpen
    const when = day === now.day ? 'hoje' : day === (now.day + 1) % 7 ? 'amanhã' : dayNames[day].replace('-feira', '').toLowerCase()
    detail = `Abre ${when} às ${formatHour(time)}`
  }
  return (
    <span className="inline-flex items-center gap-3" role="status" aria-live="polite">
      <span className="relative flex h-2.5 w-2.5">
        {status.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${status.open ? 'bg-emerald-400' : 'bg-rose-500'}`} />
      </span>
      <span className="flex flex-col leading-tight">
        <span className={`font-display font-bold tracking-[0.14em] uppercase ${compact ? 'text-sm' : 'text-base'} ${status.open ? 'text-emerald-300' : 'text-rose-300'}`}>
          {status.open ? 'Aberto agora' : 'Fechado agora'}
        </span>
        {detail && <span className="text-xs text-mist">{detail}</span>}
      </span>
    </span>
  )
}

import type { DayKey, OpeningPeriod } from '../config/business'

export interface ZonedNow {
  day: DayKey
  minutes: number // minutos desde 00:00
}

const WEEKDAYS: Record<string, DayKey> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

/** Dia da semana e horário atuais no fuso informado (independe do fuso do visitante). */
export function zonedNow(timeZone: string, date: Date = new Date()): ZonedNow {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  return {
    day: WEEKDAYS[get('weekday')],
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  }
}

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export const formatHour = (hhmm: string) => hhmm.replace(':', 'h').replace('h00', 'h')

export type OpenStatus =
  | { open: true; closesAt: string }
  | { open: false; nextOpen: { day: DayKey; time: string } | null }

/** Calcula se está aberto agora e, se fechado, quando abre novamente. */
export function getOpenStatus(
  hours: Partial<Record<DayKey, OpeningPeriod>>,
  now: ZonedNow,
): OpenStatus {
  const today = hours[now.day]
  if (today && now.minutes >= toMinutes(today.open) && now.minutes < toMinutes(today.close)) {
    return { open: true, closesAt: today.close }
  }
  for (let i = 0; i < 7; i++) {
    const day = ((now.day + i) % 7) as DayKey
    const p = hours[day]
    if (!p) continue
    if (i === 0 && now.minutes >= toMinutes(p.open)) continue
    return { open: false, nextOpen: { day, time: p.open } }
  }
  return { open: false, nextOpen: null }
}

import { useEffect, useState } from 'react'
import { business } from '../config/business'
import { getOpenStatus, zonedNow, type OpenStatus, type ZonedNow } from '../lib/hours'

/** Status de funcionamento em tempo real (America/Sao_Paulo), atualizado a cada 30 s. */
export function useOpenStatus(): { now: ZonedNow; status: OpenStatus } {
  const [now, setNow] = useState(() => zonedNow(business.timeZone))
  useEffect(() => {
    const id = window.setInterval(() => setNow(zonedNow(business.timeZone)), 30_000)
    return () => window.clearInterval(id)
  }, [])
  return { now, status: getOpenStatus(business.hours, now) }
}

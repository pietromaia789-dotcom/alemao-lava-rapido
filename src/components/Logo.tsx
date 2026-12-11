import { useId } from 'react'
import { business } from '../config/business'

interface BadgeProps {
  className?: string
  /** Remove os textos curvos (usado em tamanhos muito pequenos) */
  simple?: boolean
  title?: string
}

/** Versão vetorial refinada do selo original do Alemão: disco azul em dois tons, ALEMÃO / LAVA RÁPIDO em amarelo,
 *  carro de frente com bolhas de espuma, pontos brancos laterais e "Desde <ano>" (textos em business.brand). */
export function LogoBadge({ className, simple = false, title = business.shortName }: BadgeProps) {
  const uid = useId().replace(/:/g, '')
  const top = `top-${uid}`
  const bottom = `bottom-${uid}`
  const shade = `shade-${uid}`
  const tag = `tag-${uid}`
  const car = (
    <g>
      {/* bolhas de espuma */}
      <g fill="#1246C5">
        <circle cx="-9" cy="-36" r="5" />
        <circle cx="0" cy="-39" r="6.5" />
        <circle cx="10" cy="-35" r="4.5" />
        <circle cx="-17" cy="-31" r="3" />
        <circle cx="17" cy="-30" r="2.6" />
      </g>
      <path fill="#087BFF" d="M24,-40 l1,2.6 2.6,1 -2.6,1 -1,2.6 -1,-2.6 -2.6,-1 2.6,-1z M-25,-38 l.8,2 2,.8 -2,.8 -.8,2 -.8,-2 -2,-.8 2,-.8z" />
      {/* carro de frente */}
      <path fill="#1246C5" d="M-17,-14 L-12.5,-26 Q-11.5,-28.5 -8.5,-28.5 H8.5 Q11.5,-28.5 12.5,-26 L17,-14 Z" />
      <path fill="#ffffff" d="M-13,-15.5 L-9.6,-24.5 Q-9,-25.6 -7.6,-25.6 H7.6 Q9,-25.6 9.6,-24.5 L13,-15.5 Z" />
      <rect x="-31" y="-16" width="7" height="4.5" rx="2" fill="#1246C5" />
      <rect x="24" y="-16" width="7" height="4.5" rx="2" fill="#1246C5" />
      <rect x="-26" y="-16" width="52" height="21" rx="6" fill="#1246C5" />
      <rect x="-24" y="2" width="10" height="10" rx="2.5" fill="#1246C5" />
      <rect x="14" y="2" width="10" height="10" rx="2.5" fill="#1246C5" />
      <ellipse cx="-16.5" cy="-7" rx="5.5" ry="3.2" fill="#ffffff" />
      <ellipse cx="16.5" cy="-7" rx="5.5" ry="3.2" fill="#ffffff" />
      <rect x="-8" y="-6.5" width="16" height="3" rx="1.5" fill="#ffffff" />
      <rect x="-18" y="0" width="36" height="1.6" rx=".8" fill="#ffffff" opacity=".85" />
    </g>
  )
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={title}>
      <defs>
        <path id={top} d="M36,100 A64,64 0 0 1 164,100" />
        <path id={bottom} d="M13,100 A87,87 0 0 0 187,100" />
        <path id={tag} d="M57,100 A43,43 0 0 1 143,100" />
        <linearGradient id={shade} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f6ae0" />
          <stop offset=".5" stopColor="#2a62d6" />
          <stop offset=".5" stopColor="#1246C5" />
          <stop offset="1" stopColor="#0e3aa6" />
        </linearGradient>
      </defs>
      {/* anel externo preto com filete amarelo */}
      <circle cx="100" cy="100" r="99" fill="#050608" />
      <circle cx="100" cy="100" r="98" fill="none" stroke="#FFD600" strokeWidth="1.4" />
      {/* disco azul em dois tons, como no selo original */}
      <circle cx="100" cy="100" r="93" fill={`url(#${shade})`} />
      {!simple && (
        <>
          <text fill="#FFD600" fontFamily="'Barlow Condensed', sans-serif" fontWeight="800" fontSize="27" letterSpacing="2.5">
            <textPath href={`#${top}`} startOffset="50%" textAnchor="middle">
              {business.brand.top}
            </textPath>
          </text>
          <text fill="#FFD600" fontFamily="'Barlow Condensed', sans-serif" fontWeight="800" fontSize="22" letterSpacing="2.6">
            <textPath href={`#${bottom}`} startOffset="50%" textAnchor="middle">
              {business.brand.bottom}
            </textPath>
          </text>
          {/* pontos brancos laterais */}
          <circle cx="23" cy="100" r="4.2" fill="#ffffff" />
          <circle cx="177" cy="100" r="4.2" fill="#ffffff" />
        </>
      )}
      <circle cx="100" cy="100" r={simple ? 74 : 56} fill="#ffffff" />
      {!simple && (
        <>
          <text fill="#1246C5" fontFamily="'Barlow Condensed', sans-serif" fontWeight="600" fontSize="7.6" letterSpacing=".6">
            <textPath href={`#${tag}`} startOffset="50%" textAnchor="middle">
              {business.brand.logoTagline}
            </textPath>
          </text>
          {business.brand.since && (
            <>
              <text x="100" y="138" textAnchor="middle" fill="#050608" fontFamily="'Barlow Condensed', sans-serif" fontStyle="italic" fontWeight="700" fontSize="8" letterSpacing="1.2">
                Desde {business.brand.since}
              </text>
              <rect x="84" y="140" width="32" height=".9" fill="#050608" />
            </>
          )}
        </>
      )}
      <g transform={`translate(100 ${simple ? 112 : 112}) scale(${simple ? 1.55 : 0.95})`}>{car}</g>
    </svg>
  )
}

/** Selo + nome, para cabeçalho e rodapé. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoBadge className="h-11 w-11 shrink-0 drop-shadow-[0_0_18px_rgba(8,123,255,0.35)] md:h-12 md:w-12" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.45rem] font-extrabold tracking-[0.14em] text-white">
          {business.brand.top}
        </span>
        <span className="mt-1 font-display text-[0.68rem] font-semibold tracking-[0.34em] text-sun">
          {business.brand.bottom}
        </span>
      </span>
    </span>
  )
}

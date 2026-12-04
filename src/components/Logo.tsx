import { useId } from 'react'
import { resolveLogo } from '../lib/assets'

interface LogoProps {
  /** `true` em fundos escuros (navbar, hero, rodapé). */
  onDark?: boolean
  className?: string
}

/**
 * Logotipo. Usa o arquivo oficial de `src/assets/brand/` quando existir;
 * caso contrário, exibe o logotipo PROVISÓRIO (símbolo de horizonte + wordmark).
 */
export function Logo({ onDark = false, className = '' }: LogoProps) {
  const gradientId = useId()
  const custom = onDark ? (resolveLogo('white') ?? resolveLogo('default')) : resolveLogo('default')

  if (custom) {
    return (
      <img
        src={custom}
        alt="HorizonTec"
        className={`h-9 md:h-10 w-auto object-contain transition-all duration-300 ${
          onDark ? 'drop-shadow-[0_0_12px_rgba(56,207,242,0.4)] brightness-110' : ''
        } ${className}`}
        height={40}
      />
    )
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#516BFF" />
            <stop offset="1" stopColor="#38CFF2" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="10" fill={onDark ? '#14246A' : '#0D1B4C'} />
        <path
          d="M6 26a14 14 0 0 1 28 0"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M12 26a8 8 0 0 1 16 0"
          fill="none"
          stroke="#fff"
          strokeOpacity=".92"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path d="M5 31h30" stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span
        className={`font-display text-[1.2rem] leading-none font-extrabold tracking-tight ${
          onDark ? 'text-white' : 'text-navy-900'
        }`}
      >
        Horizon<span className={onDark ? 'text-cyan-400' : 'text-brand-600'}>Tec</span>
      </span>
      <span className="sr-only"> (logotipo provisório)</span>
    </span>
  )
}

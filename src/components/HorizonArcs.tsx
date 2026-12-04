import { useId } from 'react'

interface HorizonArcsProps {
  className?: string
}

/**
 * Motivo gráfico central da identidade: arcos concêntricos de "horizonte"
 * com alguns nós, evocando conexão. Puramente decorativo.
 */
export function HorizonArcs({ className = '' }: HorizonArcsProps) {
  const gradientId = useId()
  return (
    <svg
      viewBox="0 0 800 800"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#516BFF" stopOpacity="0" />
          <stop offset="0.5" stopColor="#516BFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#38CFF2" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#fff" strokeOpacity="0.09" strokeWidth="1.5">
        <circle cx="400" cy="800" r="150" />
        <circle cx="400" cy="800" r="250" />
        <circle cx="400" cy="800" r="350" />
        <circle cx="400" cy="800" r="450" />
        <circle cx="400" cy="800" r="550" />
      </g>
      <circle cx="400" cy="800" r="300" fill="none" stroke={`url(#${gradientId})`} strokeWidth="2.5" />
      <circle cx="400" cy="800" r="500" fill="none" stroke={`url(#${gradientId})`} strokeWidth="1.5" opacity="0.6" />
      <g fill="#38CFF2">
        <circle cx="188" cy="588" r="5" />
        <circle cx="400" cy="300" r="5" opacity="0.85" />
        <circle cx="612" cy="588" r="4" opacity="0.7" />
        <circle cx="94" cy="446" r="3" opacity="0.5" />
      </g>
      <g stroke="#fff" strokeOpacity="0.18" strokeWidth="1">
        <line x1="188" y1="588" x2="400" y2="300" />
        <line x1="400" y1="300" x2="612" y2="588" />
      </g>
    </svg>
  )
}

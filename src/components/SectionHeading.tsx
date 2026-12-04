import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  id: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  className?: string
}

/** Cabeçalho padrão de seção: eyebrow + h2 + descrição opcional. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const dark = tone === 'dark'
  return (
    <Reveal
      className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}
    >
      <p
        className={`eyebrow mb-4 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''} ${
          dark ? 'text-cyan-400' : 'text-brand-600'
        }`}
      >
        <span aria-hidden="true" className={`h-px w-8 ${dark ? 'bg-cyan-400/70' : 'bg-brand-600/60'}`} />
        {eyebrow}
      </p>
      <h2 id={id} className={`text-h2 ${dark ? 'text-white' : 'text-navy-900'}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-lead mt-5 ${dark ? 'text-white/75' : 'text-muted'}`}>{description}</p>
      )}
    </Reveal>
  )
}

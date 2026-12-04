import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'primary-dark' | 'outline-dark' | 'outline-light'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: Variant
  arrow?: boolean
  className?: string
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.95rem] font-semibold ' +
  'transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none'

const variants: Record<Variant, string> = {
  // Fundo claro: azul institucional (contraste 7,6:1 com branco)
  primary: 'bg-brand-600 text-white shadow-card hover:bg-navy-900 hover:shadow-lift',
  // Fundo escuro: ciano com texto navy
  'primary-dark': 'bg-cyan-400 text-navy-950 hover:bg-white hover:shadow-[0_12px_30px_-10px_rgb(56_207_242_/_0.6)]',
  'outline-dark': 'border border-white/30 text-white hover:border-white hover:bg-white/10',
  'outline-light': 'border border-navy-900/20 text-navy-900 hover:border-navy-900 hover:bg-navy-900/5',
}

/** Botão-link (a navegação do site é por âncoras, então todo botão é um `<a>`). */
export function Button({ href, children, variant = 'primary', arrow = true, className = '' }: ButtonProps) {
  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      {arrow && (
        <ArrowRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
          aria-hidden="true"
        />
      )}
    </a>
  )
}

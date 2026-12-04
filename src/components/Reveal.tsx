import { createElement, useRef, type ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

interface RevealProps {
  children: ReactNode
  /** Atraso em ms, útil para escalonar itens de uma lista. */
  delay?: number
  as?: 'div' | 'li' | 'article' | 'header' | 'p'
  className?: string
}

/** Fade-in suave ao entrar na tela. Sem JS ou com movimento reduzido, o conteúdo aparece direto. */
export function Reveal({ children, delay = 0, as = 'div', className = '' }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const visible = useReveal(ref)

  return createElement(
    as,
    {
      ref,
      className: `reveal ${visible ? 'is-visible' : ''} ${className}`,
      style: { '--reveal-delay': `${delay}ms` } as React.CSSProperties,
    },
    children,
  )
}

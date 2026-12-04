import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles/index.css'

/**
 * Progressive enhancement: o conteúdo só começa oculto (para o fade-in)
 * quando o JS está ativo e o usuário não pediu redução de movimento.
 */
export function mountPage(page: ReactNode) {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('reveal-ready')
  }

  createRoot(document.getElementById('root')!).render(<StrictMode>{page}</StrictMode>)
}

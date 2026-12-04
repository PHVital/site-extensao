import type { ReactNode } from 'react'
import { Footer } from '../sections/Footer'
import type { PageId } from '../types/content'
import { Navbar } from './Navbar'

interface PageLayoutProps {
  currentPage: PageId
  children: ReactNode
}

/** Estrutura compartilhada entre todas as páginas estáticas: skip link, Navbar, main e Footer. */
export function PageLayout({ currentPage, children }: PageLayoutProps) {
  return (
    <>
      <a
        href="#conteudo"
        className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-navy-950 transition-transform focus:translate-y-0"
      >
        Ir para o conteúdo
      </a>
      <Navbar currentPage={currentPage} />
      <main id="conteudo">{children}</main>
      <Footer currentPage={currentPage} />
    </>
  )
}

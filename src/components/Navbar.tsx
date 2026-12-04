import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navigation } from '../data/navigation'
import type { PageId } from '../types/content'
import { Logo } from './Logo'

interface NavbarProps {
  currentPage: PageId
}

export function Navbar({ currentPage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Esc fecha o menu e devolve o foco ao botão; ao ampliar a janela, o menu mobile some.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`on-dark fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        solid
          ? 'border-b border-white/10 bg-navy-950/92 shadow-[0_8px_30px_-12px_rgb(0_0_0_/_0.5)] backdrop-blur-md'
          : 'border-b border-white/5 bg-navy-950/45 backdrop-blur-xs'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-[4.5rem]">
        <a href="./index.html" aria-label="HorizonTec — ir para a página inicial (O Grupo)" className="rounded-md">
          <Logo onDark />
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1.5">
            {navigation.map((item) => {
              const isActive = currentPage === item.id
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative block rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200 after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-cyan-400 after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 ${
                      isActive ? 'font-semibold text-white after:scale-x-100' : 'text-white/75 after:scale-x-0'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="grid size-11 place-items-center rounded-lg text-white transition-colors hover:bg-white/10 md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Principal (mobile)"
        hidden={!open}
        className="border-t border-white/10 md:hidden"
      >
        <ul className="container-page flex flex-col py-3">
          {navigation.map((item) => {
            const isActive = currentPage === item.id
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-lg px-3 py-3.5 text-lg font-semibold transition-colors hover:bg-white/10 ${
                    isActive ? 'text-cyan-400' : 'text-white'
                  }`}
                >
                  {item.label}
                  {isActive && <span className="size-2 rounded-full bg-cyan-400" aria-hidden="true" />}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}

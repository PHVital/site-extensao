import { Logo } from '../components/Logo'
import { navigation } from '../data/navigation'
import { site } from '../data/site'
import type { PageId } from '../types/content'

interface FooterProps {
  currentPage?: PageId
}

export function Footer({ currentPage }: FooterProps) {
  const year = new Date().getFullYear()
  const { institution, footer, courseCode, domain } = site

  return (
    <footer className="on-dark bg-navy-950 text-white/75">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="./index.html" aria-label="HorizonTec — voltar ao início" className="inline-block rounded-md">
              <Logo onDark />
            </a>
            <p className="mt-5 max-w-md text-sm leading-relaxed">{footer.description}</p>
          </div>

          <nav aria-label="Rodapé" className="md:col-span-3">
            <h2 className="eyebrow mb-4 text-white">Páginas do projeto</h2>
            <ul className="space-y-2.5 text-sm">
              {navigation.map((item) => {
                const isActive = currentPage === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-block transition-colors hover:text-cyan-400 ${
                        isActive ? 'font-semibold text-cyan-400' : ''
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="eyebrow mb-4 text-white">Instituição e Projeto</h2>
            <ul className="space-y-2 text-sm">
              <li className="font-medium text-white/95">{institution.name}</li>
              <li>Projeto de Extensão — {courseCode}</li>
              <li className="font-mono text-xs text-cyan-400/90">{domain}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} HorizonTec. {footer.credits}
          </p>
          <p className="text-white/60">Extensão Acadêmica • {courseCode}</p>
        </div>
      </div>
    </footer>
  )
}

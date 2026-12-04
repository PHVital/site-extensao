import { PageLayout } from '../components/PageLayout'
import { About } from '../sections/About'
import { DemandPreview } from '../sections/DemandPreview'
import { Hero } from '../sections/Hero'
import { Team } from '../sections/Team'

/**
 * Página 1 — Index (`index.html`): O Grupo
 * Ordem fiel às anotações do professor:
 * 1. Menu para as páginas
 * 2. Foto do grupo (em destaque no Hero)
 * 3. Nome do projeto + Integrantes + Texto
 * 4. Sobre (participação, formação, conversas com o demandante)
 * 5. Demandante (dados + demanda recebida)
 * 6. Botão para ir para a página da Demanda
 */
export function HomePage() {
  return (
    <PageLayout currentPage="home">
      <Hero />
      <Team />
      <About />
      <DemandPreview />
    </PageLayout>
  )
}

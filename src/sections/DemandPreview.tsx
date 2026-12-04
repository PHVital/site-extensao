import { Building2, ClipboardList, UserCheck } from 'lucide-react'
import { Button } from '../components/Button'
import { HorizonArcs } from '../components/HorizonArcs'
import { Reveal } from '../components/Reveal'
import { site } from '../data/site'

/**
 * Quinto e sexto itens da página inicial:
 * - Dados resumidos do demandante + demanda recebida;
 * - Botão principal para ir para a página da Demanda (`./demanda.html`).
 */
export function DemandPreview() {
  const { demandPreview } = site

  return (
    <section
      id="demandante"
      aria-labelledby="titulo-demandante"
      className="on-dark section-y relative isolate overflow-hidden bg-navy-900 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_70%_60%_at_80%_100%,rgb(81_107_255_/_0.35),transparent_70%)]"
      />
      <div className="bg-tech-grid absolute inset-0 -z-10 opacity-75" aria-hidden="true" />
      <HorizonArcs className="absolute -bottom-1/2 left-1/2 -z-10 w-[160%] max-w-[1150px] -translate-x-1/2 opacity-75" />

      <div className="container-page">
        <Reveal className="mx-auto max-w-4xl rounded-3xl border border-white/15 bg-navy-950/70 p-7 shadow-lift backdrop-blur-sm sm:p-12">
          <p className="eyebrow mb-4 inline-flex items-center gap-3 text-cyan-400">
            <span className="h-px w-8 bg-cyan-400/70" aria-hidden="true" />
            {demandPreview.eyebrow}
          </p>

          <h2 id="titulo-demandante" className="text-h2 text-white">
            {demandPreview.title}
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="eyebrow mb-2 flex items-center gap-2 text-cyan-400">
                <UserCheck className="size-4" aria-hidden="true" />
                Demandante
              </p>
              <p className="font-display text-xl font-bold text-white">{demandPreview.demandantName}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-white/75">
                <Building2 className="size-4 shrink-0 text-cyan-400/80" aria-hidden="true" />
                {demandPreview.demandantRole}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="eyebrow mb-2 flex items-center gap-2 text-cyan-400">
                <ClipboardList className="size-4" aria-hidden="true" />
                Demanda recebida
              </p>
              <p className="text-sm leading-relaxed text-white/85">{demandPreview.summary}</p>
            </div>
          </div>

          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Button href={demandPreview.ctaHref} variant="primary-dark">
              {demandPreview.ctaLabel}
            </Button>
            <Button href="./acoes.html" variant="outline-dark" arrow={false}>
              Ver ações realizadas
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

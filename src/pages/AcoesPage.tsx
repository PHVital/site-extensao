import { ArrowLeft, CalendarCheck, Film, Megaphone, MessageSquareQuote, Monitor, Users } from 'lucide-react'
import { Button } from '../components/Button'
import { HorizonArcs } from '../components/HorizonArcs'
import { PageLayout } from '../components/PageLayout'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { VideoPlayer } from '../components/VideoPlayer'
import { actionVideos, testimonials } from '../data/events'
import { Events } from '../sections/Events'
import { Gallery } from '../sections/Gallery'

const summaryCards = [
  {
    icon: Users,
    title: '17º CONICT — Presencial',
    text: 'Monitoria em salas de apresentação (G-32, G-56 e auditório), organização de equipamentos, controle de tempo e listas de presença.',
  },
  {
    icon: Monitor,
    title: '17º CONICT — Virtual',
    text: 'Mediação das salas virtuais no Google Meet, projeção de QR Codes de presença, organização de apresentadores e suporte pelo chat.',
  },
  {
    icon: CalendarCheck,
    title: 'EXATECCA 2026',
    text: 'Apoio operacional e audiovisual em apresentações técnicas, protótipos e mesas de palestras no auditório do câmpus.',
  },
  {
    icon: Megaphone,
    title: 'Apoio na Divulgação',
    text: 'Auxílio na comunicação das atividades e orientações para ampliar o engajamento da comunidade do IFSP Câmpus Guarulhos.',
  },
]

/**
 * Página 3 — Ações (`acoes.html`)
 * Explica e reúne tudo o que o grupo HorizonTec fez no ano:
 * 1. Visão geral das frentes do ano
 * 2. Registro detalhado com fotos alternáveis por evento/ação
 * 3. Galeria completa com filtros e Lightbox
 * 4. Espaço para vídeos adicionais e depoimentos
 */
export function AcoesPage() {
  const hasExtras = actionVideos.length > 0 || testimonials.length > 0

  return (
    <PageLayout currentPage="acoes">
      {/* Hero da Página de Ações */}
      <section
        aria-labelledby="titulo-acoes"
        className="on-dark relative isolate overflow-hidden bg-navy-900 pt-28 pb-20 text-white lg:pt-36 lg:pb-24"
      >
        <div className="absolute inset-0 -z-30 bg-[radial-gradient(ellipse_80%_60%_at_75%_25%,rgb(81_107_255_/_0.35),transparent_60%),radial-gradient(ellipse_60%_50%_at_10%_100%,rgb(56_207_242_/_0.14),transparent_60%)]" />
        <div className="bg-tech-grid absolute inset-0 -z-10" aria-hidden="true" />
        <HorizonArcs className="absolute -right-1/4 -bottom-1/2 -z-10 w-[135%] max-w-[1050px] opacity-70" />

        <div className="container-page max-w-4xl">
          <a
            href="./demanda.html"
            className="reveal-hero mb-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar para A Demanda
          </a>

          <p className="eyebrow reveal-hero mb-4 flex items-center gap-3 text-cyan-400">
            <span className="h-px w-8 bg-cyan-400/70" aria-hidden="true" />
            Ações Realizadas • ECO2024
          </p>

          <h1 id="titulo-acoes" className="text-display reveal-hero text-white" style={{ animationDelay: '70ms' }}>
            Tudo o que fizemos ao longo do projeto.
          </h1>

          <p className="text-lead reveal-hero mt-6 max-w-2xl text-white/80" style={{ animationDelay: '140ms' }}>
            Um registro completo da nossa atuação no IFSP Câmpus Guarulhos durante o ano: monitoria de apresentações presenciais e remotas no 17º CONICT, apoio na EXATECCA 2026 e divulgação dos eventos.
          </p>

          <div className="reveal-hero mt-9 flex flex-wrap gap-3" style={{ animationDelay: '200ms' }}>
            <Button href="#detalhes-acoes" variant="primary-dark">
              Ver frentes de atuação
            </Button>
            <Button href="#galeria" variant="outline-dark" arrow={false}>
              Abrir galeria completa
            </Button>
          </div>
        </div>
      </section>

      {/* Resumo das 4 frentes executadas */}
      <section aria-labelledby="titulo-resumo-ano" className="section-y bg-white">
        <div className="container-page">
          <SectionHeading
            id="titulo-resumo-ano"
            eyebrow="Panorama do ano"
            title="Quatro frentes para atender a demanda do câmpus."
            description="Organizamos o trabalho em equipe para cobrir sessões simultâneas no campus, salas online e comunicação junto aos participantes."
          />

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {summaryCards.map((item, i) => {
              const Icon = item.icon
              return (
                <Reveal as="li" key={item.title} delay={i * 70}>
                  <div className="group h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-600/30 hover:bg-white hover:shadow-lift motion-reduce:transform-none">
                    <span className="mb-5 grid size-11 place-items-center rounded-xl bg-navy-900 text-cyan-400 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-navy-900">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Detalhamento de cada ação com fotos alternáveis */}
      <Events />

      {/* Galeria completa com filtros e Lightbox */}
      <Gallery />

      {/* Vídeos complementares e Depoimentos */}
      <section id="depoimentos" aria-labelledby="titulo-extras" className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading
            id="titulo-extras"
            eyebrow="Registros complementares"
            title="Vídeos das ações e depoimentos."
            description="Espaço dedicado a relatos de participantes, organizadores e registros audiovisuais das atividades realizadas."
          />

          {hasExtras ? (
            <div className="mt-12 space-y-12">
              {actionVideos.length > 0 && (
                <div className="grid gap-8 lg:grid-cols-2">
                  {actionVideos.map((vid) => (
                    <VideoPlayer
                      key={vid.id}
                      title={vid.title}
                      description={vid.description}
                      localFile={vid.localFile}
                      embedUrl={vid.embedUrl}
                    />
                  ))}
                </div>
              )}

              {testimonials.length > 0 && (
                <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {testimonials.map((item, i) => (
                    <Reveal as="li" key={item.id} delay={i * 80}>
                      <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-line bg-white p-7 shadow-card">
                        <p className="text-base leading-relaxed text-ink">“{item.quote}”</p>
                        <footer className="mt-6 border-t border-line pt-4">
                          <p className="font-display text-sm font-bold text-navy-900">{item.author}</p>
                          <p className="text-xs text-muted">{item.role}</p>
                        </footer>
                      </blockquote>
                    </Reveal>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <Reveal>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-brand-600/35 bg-white p-7">
                  <div>
                    <span className="mb-4 grid size-11 place-items-center rounded-xl bg-brand-600/10 text-brand-600">
                      <Film className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-h3 text-navy-900">Vídeos das ações</h3>
                    <p className="mt-2 text-sm text-muted">
                      Caso o grupo inclua gravações curtas dos eventos ou bastidores, basta cadastrá-las em{' '}
                      <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-navy-900">
                        src/data/events.ts
                      </code>{' '}
                      (lista <code className="font-mono text-xs">actionVideos</code>).
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={90}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-brand-600/35 bg-white p-7">
                  <div>
                    <span className="mb-4 grid size-11 place-items-center rounded-xl bg-brand-600/10 text-brand-600">
                      <MessageSquareQuote className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-h3 text-navy-900">Depoimentos</h3>
                    <p className="mt-2 text-sm text-muted">
                      Relatos reais do demandante, apresentadores ou colegas podem ser adicionados em{' '}
                      <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-navy-900">
                        src/data/events.ts
                      </code>{' '}
                      (lista <code className="font-mono text-xs">testimonials</code>).
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          )}
        </div>
      </section>

      {/* Encerramento com links de retorno */}
      <section
        aria-labelledby="titulo-fechamento-acoes"
        className="on-dark section-y relative isolate overflow-hidden bg-navy-900 text-center text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgb(81_107_255_/_0.4),transparent_70%)]"
        />
        <div className="bg-tech-grid absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <HorizonArcs className="absolute -bottom-1/2 left-1/2 -z-10 w-[170%] max-w-[1200px] -translate-x-1/2 opacity-80" />

        <div className="container-page">
          <Reveal className="mx-auto max-w-3xl">
            <p className="eyebrow mb-4 text-cyan-400">HorizonTec • ECO2024</p>
            <h2 id="titulo-fechamento-acoes" className="text-h2 text-white">
              O conhecimento se constrói em conjunto.
            </h2>
            <p className="text-lead mx-auto mt-5 max-w-2xl text-white/80">
              Cada sessão acompanhada no 17º CONICT e na EXATECCA 2026 contribuiu para fortalecer os encontros acadêmicos no IFSP Câmpus Guarulhos.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="./index.html" variant="primary-dark">
                Voltar para O Grupo
              </Button>
              <Button href="./demanda.html" variant="outline-dark" arrow={false}>
                Rever A Demanda
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </PageLayout>
  )
}

import { ArrowLeft, Building2, CheckCircle2, Globe, GraduationCap, Megaphone } from 'lucide-react'
import { Button } from '../components/Button'
import { HorizonArcs } from '../components/HorizonArcs'
import { MediaImage } from '../components/MediaImage'
import { PageLayout } from '../components/PageLayout'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { VideoPlayer } from '../components/VideoPlayer'
import { demand } from '../data/demand'
import { resolvePhoto } from '../lib/assets'

const frontIcons = {
  conict: GraduationCap,
  exatecca: Globe,
  divulgacao: Megaphone,
} as const

/**
 * Página 2 — A Demanda (`demanda.html`)
 * Ordem fiel às anotações do professor:
 * 1. Foto do demandante (preferência no local da demanda) + dados do Prof. Thiago Barcelos
 * 2. Vídeo da entrevista com o demandante
 * 3. Síntese da demanda (o que estamos fazendo para o demandante)
 * 4. Botão para mandar para Ações (`./acoes.html`)
 */
export function DemandaPage() {
  const { demandant, interviewVideo, synthesis, cta } = demand
  const demandantPhotoUrl = resolvePhoto(demandant.photo.file)

  return (
    <PageLayout currentPage="demanda">
      {/* 1. Foto do Demandante no local da demanda + Identificação */}
      <section
        aria-labelledby="titulo-demanda"
        className="on-dark relative isolate overflow-hidden bg-navy-900 pt-28 pb-20 text-white lg:pt-36 lg:pb-24"
      >
        <div className="absolute inset-0 -z-30 bg-[radial-gradient(ellipse_80%_60%_at_80%_20%,rgb(81_107_255_/_0.32),transparent_60%),radial-gradient(ellipse_60%_50%_at_10%_100%,rgb(56_207_242_/_0.12),transparent_60%)]" />
        <div className="bg-tech-grid absolute inset-0 -z-10" aria-hidden="true" />
        <HorizonArcs className="absolute -right-1/4 -bottom-1/2 -z-10 w-[130%] max-w-[1000px] opacity-65" />

        <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="relative z-10 lg:col-span-7">
            <a
              href="./index.html"
              className="reveal-hero mb-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Voltar para O Grupo
            </a>

            <p className="eyebrow reveal-hero mb-4 flex items-center gap-3 text-cyan-400">
              <span className="h-px w-8 bg-cyan-400/70" aria-hidden="true" />
              {demand.eyebrow}
            </p>

            <h1
              id="titulo-demanda"
              className="reveal-hero font-display text-[clamp(2.15rem,1.4rem+3vw,3.65rem)] leading-[1.08] font-extrabold tracking-tight text-white"
              style={{ animationDelay: '70ms' }}
            >
              {demand.title}
            </h1>

            <p className="text-lead reveal-hero mt-5 max-w-2xl text-white/80" style={{ animationDelay: '140ms' }}>
              {demand.subtitle}
            </p>

            <div
              className="reveal-hero mt-8 max-w-2xl rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs"
              style={{ animationDelay: '200ms' }}
            >
              <p className="eyebrow mb-2 text-cyan-400">Demandante</p>
              <h2 className="font-display text-2xl font-extrabold text-white">{demandant.name}</h2>
              <p className="mt-1 flex items-center gap-2 text-sm font-medium text-white/85">
                <Building2 className="size-4 shrink-0 text-cyan-400" aria-hidden="true" />
                {demandant.role} • {demandant.institution}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{demandant.context}</p>
            </div>
          </div>

          <div className="reveal-hero lg:col-span-5" style={{ animationDelay: '160ms' }}>
            <div className="relative mx-auto max-w-md lg:ml-auto">
              <div
                aria-hidden="true"
                className="absolute -inset-3 translate-x-3 translate-y-3 rounded-3xl border border-cyan-400/30 sm:-inset-4 sm:translate-x-4 sm:translate-y-4"
              />
              <MediaImage
                src={demandantPhotoUrl}
                alt={demandant.photo.alt}
                aspect="aspect-[4/3] lg:aspect-[4/4]"
                className="rounded-3xl shadow-lift ring-1 ring-white/15"
                placeholderLabel={demandant.photoPlaceholderLabel}
                priority
                variant={2}
              />
              <p className="mt-4 text-center text-xs font-medium text-white/70 lg:text-right">
                {demandant.name} — {demandant.institution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Vídeo da entrevista com o demandante */}
      <section id="entrevista" aria-labelledby="titulo-entrevista" className="section-y bg-white">
        <div className="container-page">
          <SectionHeading
            id="titulo-entrevista"
            eyebrow="Entrevista"
            title="Conversa com o demandante."
            description={interviewVideo.description}
          />

          <Reveal className="mt-10">
            <VideoPlayer
              title={interviewVideo.title}
              description="Registro da conversa com o Prof. Thiago Barcelos sobre a atuação do grupo no câmpus."
              localFile={interviewVideo.localFile}
              embedUrl={interviewVideo.embedUrl}
              poster={interviewVideo.poster}
              placeholderLabel={interviewVideo.placeholderLabel}
            />
          </Reveal>
        </div>
      </section>

      {/* 3. Síntese da demanda — o que estamos fazendo para o demandante */}
      <section id="sintese" aria-labelledby="titulo-sintese" className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading
            id="titulo-sintese"
            eyebrow={synthesis.eyebrow}
            title={synthesis.title}
          />

          <div className="mt-8 max-w-3xl space-y-5 text-lg text-muted">
            {synthesis.paragraphs.map((text, i) => (
              <Reveal key={i} as="p" delay={i * 80}>
                {text}
              </Reveal>
            ))}
          </div>

          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {synthesis.fronts.map((front, i) => {
              const Icon = frontIcons[front.icon]
              return (
                <Reveal as="li" key={front.title} delay={i * 90}>
                  <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-600/30 hover:shadow-lift motion-reduce:transform-none">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="grid size-12 place-items-center rounded-xl bg-navy-900 text-cyan-400 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <CheckCircle2 className="size-5 text-brand-600/60" aria-hidden="true" />
                    </div>
                    <h3 className="text-h3 text-navy-900">{front.title}</h3>
                    <p className="mt-1 text-xs font-semibold tracking-wide text-brand-600 uppercase">
                      {front.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{front.description}</p>
                  </article>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </section>

      {/* 4. Botão para mandar para Ações */}
      <section
        aria-labelledby="titulo-ir-acoes"
        className="on-dark section-y relative isolate overflow-hidden bg-navy-900 text-center text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgb(81_107_255_/_0.38),transparent_70%)]"
        />
        <div className="bg-tech-grid absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <HorizonArcs className="absolute -bottom-1/2 left-1/2 -z-10 w-[160%] max-w-[1100px] -translate-x-1/2 opacity-75" />

        <div className="container-page">
          <Reveal className="mx-auto max-w-3xl">
            <p className="eyebrow mb-4 text-cyan-400">Próxima etapa • Ações</p>
            <h2 id="titulo-ir-acoes" className="text-h2 text-white">
              Veja como colocamos a demanda em prática.
            </h2>
            <p className="text-lead mx-auto mt-5 max-w-2xl text-white/80">
              Confira os registros fotográficos, as frentes de monitoria presencial e virtual no 17º CONICT, a participação na EXATECCA 2026 e o apoio na divulgação.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={cta.href} variant="primary-dark">
                {cta.label}
              </Button>
              <Button href={cta.secondaryHref} variant="outline-dark" arrow={false}>
                {cta.secondaryLabel}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </PageLayout>
  )
}

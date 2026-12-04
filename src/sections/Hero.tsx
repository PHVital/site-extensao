import { Button } from '../components/Button'
import { HorizonArcs } from '../components/HorizonArcs'
import { MediaImage } from '../components/MediaImage'
import { site } from '../data/site'
import { resolvePhoto } from '../lib/assets'

export function Hero() {
  const { hero } = site
  const groupPhotoUrl = resolvePhoto(hero.groupPhoto.file)

  return (
    <section
      id="inicio"
      aria-labelledby="titulo-hero"
      className="on-dark relative isolate flex min-h-[92svh] items-center overflow-hidden bg-navy-900 pt-24 pb-16 text-white sm:pt-28 lg:pb-20"
    >
      <div className="absolute inset-0 -z-30 bg-[radial-gradient(ellipse_80%_60%_at_85%_30%,rgb(81_107_255_/_0.35),transparent_60%),radial-gradient(ellipse_60%_50%_at_0%_100%,rgb(56_207_242_/_0.14),transparent_60%)]" />
      <div className="bg-tech-grid absolute inset-0 -z-10" aria-hidden="true" />
      <HorizonArcs className="absolute -right-1/4 -bottom-1/3 -z-10 w-[140%] max-w-[1100px] opacity-70 sm:-right-[10%] sm:w-[900px] lg:-right-[8%] lg:-bottom-[30%] lg:w-[1000px]" />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow reveal-hero mb-5 inline-flex items-center gap-3 text-cyan-400">
            <span className="h-px w-10 bg-cyan-400/70" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 id="titulo-hero" className="text-display reveal-hero text-white" style={{ animationDelay: '80ms' }}>
            {hero.titleStart} <span className="text-gradient">{hero.titleAccent}</span> {hero.titleEnd}
          </h1>
          <p className="text-lead reveal-hero mt-6 max-w-xl text-white/80" style={{ animationDelay: '160ms' }}>
            {hero.subtitle}
          </p>
          <div className="reveal-hero mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '240ms' }}>
            <Button href={hero.primaryCta.href} variant="primary-dark">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="outline-dark">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        {/* Segundo item da página inicial: Foto do Grupo (exibida em destaque no desktop e mobile) */}
        <div className="reveal-hero lg:col-span-6" style={{ animationDelay: '180ms' }}>
          <div className="relative mx-auto max-w-xl lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -inset-3 translate-x-3 translate-y-3 rounded-3xl border border-cyan-400/30 sm:-inset-4 sm:translate-x-4 sm:translate-y-4"
            />
            <MediaImage
              src={groupPhotoUrl}
              alt={hero.groupPhoto.alt}
              aspect="aspect-[4/3]"
              className="rounded-3xl shadow-lift ring-1 ring-white/15"
              placeholderLabel={hero.groupPhotoPlaceholderLabel}
              priority
              variant={0}
            />
            <p className="mt-4 text-center text-xs font-medium text-white/70 lg:text-right">
              Grupo HorizonTec • IFSP Câmpus Guarulhos ({site.courseCode})
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

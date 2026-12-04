import { Layers, Sparkles, Users } from 'lucide-react'
import { MediaImage } from '../components/MediaImage'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { site } from '../data/site'
import { resolvePhoto } from '../lib/assets'

const icons = {
  organization: Layers,
  collaboration: Users,
  experience: Sparkles,
} as const

export function About() {
  const { about, pillars } = site
  const imageUrl = resolvePhoto(about.image?.file)

  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="section-y relative bg-white">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-lg lg:mx-0">
              <div
                aria-hidden="true"
                className="bg-tech-grid-light absolute -top-6 -left-6 -z-10 hidden h-3/4 w-3/4 rounded-3xl sm:block"
              />
              <div
                aria-hidden="true"
                className="absolute -right-4 -bottom-4 -z-10 h-2/3 w-2/3 rounded-3xl bg-linear-to-br from-electric-500/15 to-cyan-400/25"
              />
              <MediaImage
                src={imageUrl}
                alt={about.image?.alt ?? 'Atuação do grupo HorizonTec'}
                aspect="aspect-[4/3] lg:aspect-[4/5]"
                className="rounded-3xl shadow-lift"
                placeholderLabel={about.imagePlaceholderLabel}
                variant={1}
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeading id="titulo-sobre" eyebrow={about.eyebrow} title={about.title} />
            <div className="mt-8 space-y-5 text-lg text-muted">
              {about.paragraphs.map((text, i) => (
                <Reveal key={i} as="p" delay={i * 80}>
                  {text}
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <ul className="mt-16 grid gap-5 md:grid-cols-3 lg:mt-24">
          {pillars.map((pillar, i) => {
            const Icon = icons[pillar.icon]
            return (
              <Reveal as="li" key={pillar.title} delay={i * 100}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-600/30 hover:bg-white hover:shadow-lift motion-reduce:transform-none">
                  <span className="mb-6 grid size-12 place-items-center rounded-xl bg-navy-900 text-cyan-400 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-h3 text-navy-900">{pillar.title}</h3>
                  <p className="mt-3 text-muted">{pillar.text}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

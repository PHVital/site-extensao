import { useMemo, useState } from 'react'
import { Lightbox, type LightboxItem } from '../components/Lightbox'
import { MediaImage } from '../components/MediaImage'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { gallery, galleryCategories } from '../data/gallery'
import { resolvePhoto } from '../lib/assets'
import type { GalleryCategory } from '../types/content'

const CYCLE = 5

/**
 * Mosaico em ciclos de 5 fotos (uma grande + quatro pequenas, 4 colunas × 2 linhas).
 * Ciclos incompletos são redistribuídos para não deixar buracos.
 */
function tileClasses(index: number, total: number): string {
  const pos = index % CYCLE
  const inCycle = Math.min(CYCLE, total - (index - pos))
  const rest = inCycle - 1

  const mobile =
    pos === 0
      ? 'col-span-2 row-span-2'
      : pos === inCycle - 1 && rest % 2 === 1
        ? 'col-span-2'
        : 'col-span-1'

  const desktop: Record<number, string[]> = {
    5: ['md:col-span-2 md:row-span-2', 'md:col-span-1', 'md:col-span-1', 'md:col-span-1', 'md:col-span-1'],
    4: ['md:col-span-2 md:row-span-2', 'md:col-span-1', 'md:col-span-1', 'md:col-span-2'],
    3: ['md:col-span-2 md:row-span-2', 'md:col-span-2', 'md:col-span-2'],
    2: ['md:col-span-2 md:row-span-2', 'md:col-span-2 md:row-span-2'],
    1: ['md:col-span-4 md:row-span-2'],
  }
  const desk = desktop[inCycle][pos]
  const rowReset = desk.includes('row-span') ? '' : 'md:row-span-1'
  return `${mobile} ${desk} ${rowReset}`
}

export function Gallery() {
  const [filter, setFilter] = useState<'todos' | GalleryCategory>('todos')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const resolved = useMemo(
    () =>
      gallery
        .filter((item) => filter === 'todos' || item.category === filter)
        .map((item) => ({ ...item, src: resolvePhoto(item.file) })),
    [filter],
  )

  const viewable: LightboxItem[] = useMemo(
    () =>
      resolved
        .filter((item): item is typeof item & { src: string } => Boolean(item.src))
        .map((item) => ({ src: item.src, alt: item.alt, caption: item.caption })),
    [resolved],
  )

  const handleFilterChange = (next: 'todos' | GalleryCategory) => {
    setOpenIndex(null)
    setFilter(next)
  }

  return (
    <section id="galeria" aria-labelledby="titulo-galeria" className="section-y bg-white">
      <div className="container-page">
        <SectionHeading
          id="titulo-galeria"
          eyebrow="Galeria de momentos"
          title="Registros das ações realizadas."
          description="Fotografias da atuação do grupo HorizonTec nas salas presenciais e virtuais do 17º CONICT e na EXATECCA 2026. Clique ou toque em qualquer imagem para ampliar."
        />

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar fotografias por evento">
          {galleryCategories.map((cat) => {
            const active = filter === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleFilterChange(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  active
                    ? 'bg-navy-900 text-white shadow-card'
                    : 'border border-line bg-surface text-muted hover:border-brand-600/40 hover:text-navy-900'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        <ul className="mt-8 grid auto-rows-[8.5rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[11rem] md:auto-rows-[12rem] md:grid-cols-4 md:gap-4 lg:auto-rows-[14rem]">
          {resolved.map((item, i) => {
            const tile = tileClasses(i, resolved.length)
            const viewIndex = item.src ? viewable.findIndex((v) => v.src === item.src) : -1
            return (
              <Reveal as="li" key={item.file} delay={(i % CYCLE) * 50} className={tile}>
                {item.src ? (
                  <button
                    type="button"
                    onClick={() => setOpenIndex(viewIndex)}
                    aria-label={`Ampliar foto: ${item.alt}`}
                    className="group relative block size-full overflow-hidden rounded-2xl ring-1 ring-line"
                  >
                    <MediaImage
                      src={item.src}
                      alt={item.alt}
                      aspect="size-full"
                      zoom
                      width={1000}
                      height={800}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-navy-900/0 transition-colors duration-300 group-hover:bg-navy-900/20"
                    />
                  </button>
                ) : (
                  <MediaImage
                    alt={item.alt}
                    aspect="size-full"
                    className="rounded-2xl"
                    variant={i}
                    placeholderLabel="Foto a adicionar"
                  />
                )}
              </Reveal>
            )
          })}
        </ul>
      </div>

      <Lightbox
        items={viewable}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onChange={setOpenIndex}
      />
    </section>
  )
}

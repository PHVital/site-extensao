import { CalendarDays, Handshake, Megaphone, Tag } from 'lucide-react'
import { useState } from 'react'
import { resolvePhoto } from '../lib/assets'
import type { EventItem } from '../types/content'
import { HorizonArcs } from './HorizonArcs'
import { MediaImage } from './MediaImage'
import { Reveal } from './Reveal'

interface EventCardProps {
  event: EventItem
  index: number
  /** Inverte a posição de imagem/texto no desktop (layout alternado). */
  reverse?: boolean
}

export function EventCard({ event, index, reverse = false }: EventCardProps) {
  const [current, setCurrent] = useState(0)
  const hasPhotos = event.photos.length > 0
  const photo = hasPhotos ? (event.photos[current] ?? event.photos[0]) : undefined
  const src = resolvePhoto(photo?.file)
  const hasMany = event.photos.length > 1
  const number = String(index + 1).padStart(2, '0')
  const titleId = `${event.id}-titulo`

  return (
    <Reveal as="article" className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
        <div className="relative">
          <div
            aria-hidden="true"
            className={`absolute -inset-3 hidden rounded-3xl border border-cyan-400/25 lg:block ${
              reverse ? 'translate-x-3 translate-y-3' : '-translate-x-3 translate-y-3'
            }`}
          />

          {hasPhotos && photo ? (
            <MediaImage
              key={`${event.id}-${current}`}
              src={src}
              alt={photo.alt}
              aspect="aspect-[4/3] sm:aspect-[16/10]"
              className="rounded-2xl shadow-lift ring-1 ring-white/10"
              variant={index}
              zoom
              placeholderLabel="Foto da ação — a adicionar"
            />
          ) : (
            <div className="relative isolate flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-linear-to-br from-navy-800 via-brand-600/70 to-navy-950 p-8 text-center shadow-lift sm:aspect-[16/10]">
              <div className="bg-tech-grid absolute inset-0 -z-10" aria-hidden="true" />
              <HorizonArcs className="absolute -bottom-1/3 left-1/2 -z-10 w-[125%] -translate-x-1/2 opacity-75" />
              <span className="mb-4 grid size-14 place-items-center rounded-2xl border border-cyan-400/40 bg-cyan-400/15 text-cyan-300">
                <Megaphone className="size-7" aria-hidden="true" />
              </span>
              <p className="font-display text-xl font-bold text-white sm:text-2xl">{event.category ?? event.title}</p>
              {event.visualNote && <p className="mt-3 max-w-md text-sm text-white/80">{event.visualNote}</p>}
            </div>
          )}
        </div>

        {photo?.caption && <p className="mt-3 text-xs text-white/70 sm:text-sm">{photo.caption}</p>}

        {hasMany && (
          <ul className="mt-4 flex flex-wrap gap-2.5" aria-label={`Fotos de ${event.title}`}>
            {event.photos.map((item, i) => (
              <li key={item.file}>
                <button
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-pressed={i === current}
                  aria-label={`Ver foto ${i + 1} de ${event.photos.length}: ${item.alt}`}
                  className={`block w-16 overflow-hidden rounded-lg ring-2 transition-all duration-200 sm:w-20 ${
                    i === current ? 'ring-cyan-400' : 'opacity-65 ring-transparent hover:opacity-100'
                  }`}
                >
                  <MediaImage
                    src={resolvePhoto(item.file)}
                    alt=""
                    aspect="aspect-[4/3]"
                    variant={index + i}
                    placeholderLabel=""
                    width={200}
                    height={150}
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span
            className="font-display text-5xl leading-none font-extrabold text-transparent [-webkit-text-stroke:1.5px_rgb(56_207_242_/_0.7)]"
            aria-hidden="true"
          >
            {number}
          </span>
          {event.placeholder && (
            <span className="rounded-full border border-dashed border-cyan-400/50 px-3 py-1 text-xs font-semibold text-cyan-200">
              Conteúdo provisório
            </span>
          )}
        </div>

        <h3 id={titleId} className="text-h3 text-white sm:text-[1.75rem]">
          {event.title}
        </h3>
        <p className="mt-4 text-white/75">{event.description}</p>

        {(event.date || event.category) && (
          <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {event.date && (
              <div className="flex items-center gap-2 text-white/90">
                <CalendarDays className="size-4 shrink-0 text-cyan-400" aria-hidden="true" />
                <dt className="sr-only">Data</dt>
                <dd>{event.date}</dd>
              </div>
            )}
            {event.category && (
              <div className="flex items-center gap-2 text-white/90">
                <Tag className="size-4 shrink-0 text-cyan-400" aria-hidden="true" />
                <dt className="sr-only">Categoria</dt>
                <dd>{event.category}</dd>
              </div>
            )}
          </dl>
        )}

        {event.role && (
          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="eyebrow mb-2 flex items-center gap-2 text-cyan-400">
              <Handshake className="size-4" aria-hidden="true" />
              Atuação do HorizonTec
            </p>
            <p className="text-sm text-white/80">{event.role}</p>
          </div>
        )}
      </div>
    </Reveal>
  )
}

import { Film, Play } from 'lucide-react'
import { HorizonArcs } from './HorizonArcs'

interface VideoPlayerProps {
  title: string
  description?: string
  localFile?: string
  embedUrl?: string
  poster?: string
  placeholderLabel?: string
}

/**
 * Reprodutor de vídeo flexível:
 * 1. Usa `<video>` nativo se houver arquivo local (`public/videos/...`);
 * 2. Usa `<iframe>` se houver URL embed (YouTube/Drive);
 * 3. Caso contrário, exibe espaço reservado explícito mantendo proporção 16:9.
 */
export function VideoPlayer({
  title,
  description,
  localFile,
  embedUrl,
  poster,
  placeholderLabel = 'Vídeo da entrevista com o demandante — a adicionar',
}: VideoPlayerProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-navy-950 shadow-lift">
      <div className="relative aspect-video w-full overflow-hidden bg-navy-950">
        {localFile ? (
          <video
            controls
            playsInline
            preload="metadata"
            poster={poster}
            aria-label={title}
            className="size-full bg-black object-contain"
          >
            <source src={localFile} type="video/mp4" />
            Seu navegador não suporta a reprodução de vídeo HTML5.
          </video>
        ) : embedUrl ? (
          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="size-full border-0"
          />
        ) : (
          <div
            role="region"
            aria-label={placeholderLabel}
            className="relative isolate flex size-full flex-col items-center justify-center bg-linear-to-br from-navy-900 via-navy-800 to-brand-600/80 p-6 text-center text-white"
          >
            <div className="bg-tech-grid absolute inset-0 -z-10" aria-hidden="true" />
            <HorizonArcs className="absolute -bottom-1/3 left-1/2 -z-10 w-[120%] -translate-x-1/2 opacity-75" />

            <span className="mb-4 grid size-16 place-items-center rounded-full border border-cyan-400/50 bg-cyan-400/15 text-cyan-300 shadow-[0_0_30px_rgb(56_207_242_/_0.25)]">
              <Play className="ml-0.5 size-7" aria-hidden="true" />
            </span>

            <p className="font-display text-base font-bold text-white sm:text-lg">{placeholderLabel}</p>
            <p className="mt-2 max-w-md text-xs text-white/75 sm:text-sm">
              Espaço reservado para o arquivo de entrevista (`.mp4` em `public/videos/` ou link embed em `src/data/demand.ts`).
            </p>
          </div>
        )}
      </div>

      {(title || description) && (
        <div className="flex flex-col gap-1.5 border-t border-white/10 bg-white/[0.03] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="flex items-center gap-2 font-display text-sm font-bold text-white sm:text-base">
              <Film className="size-4 shrink-0 text-cyan-400" aria-hidden="true" />
              {title}
            </p>
            {description && <p className="mt-1 text-xs text-white/70 sm:text-sm">{description}</p>}
          </div>
        </div>
      )}
    </div>
  )
}

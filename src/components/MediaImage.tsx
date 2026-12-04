import { ImageIcon } from 'lucide-react'
import { HorizonArcs } from './HorizonArcs'

interface MediaImageProps {
  /** URL resolvida da fotografia. Sem ela, mostra o placeholder. */
  src?: string
  alt: string
  /** Classe de proporção (ex.: "aspect-[4/3]"). Reserva o espaço e evita layout shift. */
  aspect?: string
  className?: string
  /** Imagem acima da dobra: carrega imediatamente e com prioridade. */
  priority?: boolean
  /** Rótulo exibido no placeholder. */
  placeholderLabel?: string
  /** Zoom sutil ao passar o mouse sobre um ancestral com a classe `group`. */
  zoom?: boolean
  /** Alterna as composições do placeholder para que não fiquem todos iguais. */
  variant?: number
  /** Dimensões intrínsecas para o navegador reservar espaço. */
  width?: number
  height?: number
}

const gradients = [
  'from-navy-800 via-brand-600 to-electric-500',
  'from-navy-900 via-navy-800 to-brand-600',
  'from-brand-600 via-navy-800 to-navy-950',
  'from-navy-950 via-brand-600 to-cyan-400/70',
]

/** Foto com proporção fixa; quando não há arquivo, exibe um placeholder elegante e explícito. */
export function MediaImage({
  src,
  alt,
  aspect = 'aspect-[4/3]',
  className = '',
  priority = false,
  placeholderLabel = 'Foto a adicionar',
  zoom = false,
  variant = 0,
  width = 1400,
  height = 1050,
}: MediaImageProps) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-navy-900 ${aspect} ${className}`}>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          className={`absolute inset-0 size-full object-cover ${
            zoom ? 'transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none' : ''
          }`}
        />
      </div>
    )
  }

  const rotate = ['', 'scale-x-[-1]', 'rotate-180 scale-x-[-1]', 'rotate-180'][variant % 4]
  return (
    <div
      role="img"
      aria-label={`Espaço reservado: ${placeholderLabel}`}
      className={`relative isolate overflow-hidden bg-linear-to-br ${gradients[variant % 4]} ${aspect} ${className}`}
    >
      <div className="bg-tech-grid absolute inset-0 -z-10" aria-hidden="true" />
      <HorizonArcs
        className={`absolute -bottom-1/4 left-1/2 -z-10 w-[130%] -translate-x-1/2 opacity-80 ${rotate}`}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center text-white/90">
        <span className="grid size-12 place-items-center rounded-full border border-white/25 bg-white/10">
          <ImageIcon className="size-5" aria-hidden="true" />
        </span>
        <span className="text-xs font-semibold tracking-wide">{placeholderLabel}</span>
      </div>
    </div>
  )
}

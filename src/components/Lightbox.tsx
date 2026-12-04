import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'

export interface LightboxItem {
  src: string
  alt: string
  caption?: string
}

interface LightboxProps {
  items: LightboxItem[]
  /** Índice aberto, ou `null` quando fechado. */
  index: number | null
  onClose: () => void
  onChange: (index: number) => void
}

/** Ampliação de fotos com `<dialog>` nativo: foco preso, Esc fecha, setas navegam, foco volta ao gatilho. */
export function Lightbox({ items, index, onClose, onChange }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const open = index !== null && items[index] !== undefined

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const go = (step: number) => {
    if (index === null) return
    onChange((index + step + items.length) % items.length)
  }

  const item = open && index !== null ? items[index] : undefined
  const iconButton =
    'grid size-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/25'

  return (
    <dialog
      ref={ref}
      className="lightbox on-dark"
      aria-label="Visualização ampliada da fotografia"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') go(1)
        if (event.key === 'ArrowLeft') go(-1)
      }}
    >
      {item && (
        <div className="relative flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8">
          <button type="button" className={`${iconButton} absolute top-4 right-4 z-10`} onClick={onClose} aria-label="Fechar visualização">
            <X className="size-5" aria-hidden="true" />
          </button>

          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[78dvh] max-w-full rounded-lg object-contain shadow-2xl"
          />

          <div className="text-center" aria-live="polite">
            {item.caption && <p className="text-sm text-white/90">{item.caption}</p>}
            <p className="mt-1 text-xs text-white/70">
              Foto {(index ?? 0) + 1} de {items.length}
            </p>
          </div>

          {items.length > 1 && (
            <>
              <button type="button" className={`${iconButton} absolute top-1/2 left-3 -translate-y-1/2 sm:left-6`} onClick={() => go(-1)} aria-label="Foto anterior">
                <ChevronLeft className="size-6" aria-hidden="true" />
              </button>
              <button type="button" className={`${iconButton} absolute top-1/2 right-3 -translate-y-1/2 sm:right-6`} onClick={() => go(1)} aria-label="Próxima foto">
                <ChevronRight className="size-6" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      )}
    </dialog>
  )
}

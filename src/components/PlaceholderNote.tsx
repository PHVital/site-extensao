import { Info } from 'lucide-react'

interface PlaceholderNoteProps {
  tone?: 'light' | 'dark'
  children: string
  className?: string
}

/** Aviso discreto de conteúdo provisório. Cada seção só o exibe enquanto houver placeholders nos dados. */
export function PlaceholderNote({ tone = 'light', children, className = '' }: PlaceholderNoteProps) {
  const styles =
    tone === 'dark'
      ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-100'
      : 'border-brand-600/30 bg-brand-600/5 text-brand-600'
  return (
    <p
      className={`inline-flex items-start gap-2 rounded-lg border border-dashed px-3 py-2 text-sm font-medium ${styles} ${className}`}
    >
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}

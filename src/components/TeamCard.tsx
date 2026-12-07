import { UserRound } from 'lucide-react'
import { resolvePhoto } from '../lib/assets'
import type { TeamMember } from '../types/content'
import { Reveal } from './Reveal'

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ''
  const first = parts[0][0]
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

interface TeamCardProps {
  member: TeamMember
  delay?: number
  className?: string
}

export function TeamCard({ member, delay = 0, className = '' }: TeamCardProps) {
  const src = resolvePhoto(member.photo?.file)

  return (
    <Reveal as="li" delay={delay} className={`h-full ${className}`}>
      {/* Mobile: foto/avatar compacto ao lado do texto. >= sm: vertical. */}
      <article className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-line bg-white p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift motion-reduce:transform-none sm:flex-col sm:items-stretch sm:gap-0 sm:p-5">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-electric-500 to-cyan-400 transition-transform duration-500 group-hover:scale-x-100"
        />
        <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-xl bg-linear-to-br from-navy-900 to-brand-600 sm:aspect-square sm:w-auto">
          {src ? (
            <img
              src={src}
              alt={member.photo?.alt ?? `Foto de ${member.name}`}
              width={600}
              height={600}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
            />
          ) : (
            <div
              className="absolute inset-0 grid place-items-center text-white"
              role="img"
              aria-label={member.placeholder ? 'Espaço reservado para a foto do integrante' : `Iniciais de ${member.name}`}
            >
              <div className="bg-tech-grid absolute inset-0" aria-hidden="true" />
              {member.placeholder ? (
                <UserRound className="relative size-10 text-white/80 sm:size-12" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <span className="relative font-display text-2xl font-extrabold tracking-tight sm:text-5xl">
                  {initials(member.name)}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col sm:mt-5">
          <h3 className="font-display text-base leading-snug font-bold text-navy-900 sm:text-lg">{member.name}</h3>
          {member.academicId && (
            <p className="mt-1 font-mono text-xs font-medium text-muted sm:text-sm">{member.academicId}</p>
          )}
          {member.role && (
            <p className="mt-2.5 inline-flex w-fit rounded-full bg-brand-600/8 px-3 py-1 text-xs font-semibold text-brand-600 sm:mt-3">
              {member.role}
            </p>
          )}
        </div>
      </article>
    </Reveal>
  )
}

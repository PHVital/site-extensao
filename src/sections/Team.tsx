import { SectionHeading } from '../components/SectionHeading'
import { TeamCard } from '../components/TeamCard'
import { site } from '../data/site'
import { team } from '../data/team'

export function Team() {
  const { teamSection } = site
  const isFive = team.length === 5

  return (
    <section id="integrantes" aria-labelledby="titulo-equipe" className="section-y bg-surface">
      <div className="container-page">
        <SectionHeading
          id="titulo-equipe"
          eyebrow={teamSection.eyebrow}
          title={teamSection.title}
          description={teamSection.intro}
        />

        {/* Grid de 6 colunas no desktop: quando há 5 integrantes, 3 ficam na primeira linha e 2 centralizados na segunda */}
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {team.map((member, i) => {
            const desktopSpan = isFive && i === 3 ? 'lg:col-span-2 lg:col-start-2' : 'lg:col-span-2'
            return <TeamCard key={member.id} member={member} delay={(i % 3) * 80} className={desktopSpan} />
          })}
        </ul>
      </div>
    </section>
  )
}

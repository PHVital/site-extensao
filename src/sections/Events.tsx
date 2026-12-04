import { EventCard } from '../components/EventCard'
import { SectionHeading } from '../components/SectionHeading'
import { actions } from '../data/events'

export function Events() {
  return (
    <section
      id="detalhes-acoes"
      aria-labelledby="titulo-eventos"
      className="on-dark section-y relative isolate overflow-hidden bg-navy-900 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_40%_at_100%_0%,rgb(81_107_255_/_0.22),transparent_70%),radial-gradient(ellipse_50%_40%_at_0%_100%,rgb(56_207_242_/_0.1),transparent_70%)]"
      />
      <div className="container-page">
        <SectionHeading
          id="titulo-eventos"
          tone="dark"
          eyebrow="Registro das frentes de atuação"
          title="Onde atuamos ao longo do ano."
          description="Detalhamento das atividades realizadas pelo grupo HorizonTec no 17º CONICT (presencial e virtual), na EXATECCA 2026 e no apoio à divulgação."
        />

        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-32">
          {actions.map((action, i) => (
            <EventCard key={action.id} event={action} index={i} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

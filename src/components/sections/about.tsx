import { StatCounter } from "@/components/content/stat-counter"
import { TeamCard } from "@/components/content/team-card"
import { ValueCard } from "@/components/content/value-card"
import { copy } from "@/content/copy"
import { stats } from "@/content/stats"
import { teamMembers } from "@/content/team"
import { values } from "@/content/values"

export function About() {
  const text = copy.about
  const visibleStats = stats.filter((stat) => stat.visible)
  const visibleValues = values.filter((value) => value.visible)
  const visibleTeam = teamMembers.filter((member) => member.visible)

  return (
    <section
      aria-labelledby="about-title"
      className="border-b border-ivory/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="about"
    >
      <div className="mx-auto grid max-w-[1320px] gap-16 lg:gap-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-brand-lime uppercase">
              {text.eyebrow}
            </p>
            <h1
              className="mt-4 font-display text-5xl leading-[0.98] tracking-[-0.05em] text-ivory sm:text-7xl"
              id="about-title"
            >
              {text.title}
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-ivory/70">
              {text.description}
            </p>
          </div>
          <blockquote className="border-l-2 border-brand-lime pl-6 sm:pl-8">
            <p className="font-display text-4xl leading-[1.05] tracking-[-0.045em] text-ivory sm:text-6xl">
              {text.pullQuote}
            </p>
          </blockquote>
        </div>

        {visibleStats.length > 0 && (
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visibleStats.map((stat) => (
              <StatCounter
                key={stat.id}
                label={stat.label}
                value={stat.value}
              />
            ))}
          </dl>
        )}

        {visibleValues.length > 0 && (
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-brand-lime uppercase">
              {text.valuesEyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] tracking-[-0.045em] text-ivory sm:text-6xl">
              {text.valuesTitle}
            </h2>
            <div className="mt-8 grid gap-3 lg:grid-cols-3">
              {visibleValues.map((value) => (
                <ValueCard key={value.id} value={value} />
              ))}
            </div>
          </div>
        )}

        {visibleTeam.length > 0 && (
          <div>
            <h2 className="font-display text-4xl tracking-[-0.045em] text-ivory sm:text-5xl">
              {text.teamTitle}
            </h2>
            <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">
              {visibleTeam.map((member) => (
                <li
                  className="w-[min(78vw,20rem)] shrink-0 snap-start md:w-auto"
                  key={member.id}
                >
                  <TeamCard member={member} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

import { Aperture, HeartHandshake, TrendingUp } from "lucide-react"

import { SceneLabel } from "@/components/brand/scene-label"
import { stats } from "@/content/stats"
import { values } from "@/content/values"

const valueIcons = [HeartHandshake, Aperture, TrendingUp]

export function About() {
  const visibleStats = stats.filter((stat) => stat.visible)
  const visibleValues = values.filter((value) => value.visible)

  return (
    <section
      aria-labelledby="about-title"
      className="border-ivory/10 border-b px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="about"
    >
      <div className="mx-auto max-w-[1320px]">
        <SceneLabel number="04">The Studio</SceneLabel>
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <h2
              className="text-ivory font-display text-4xl leading-[1.04] tracking-[-0.05em] sm:text-6xl"
              id="about-title"
            >
              A clear vision.
              <br />A considered frame.
            </h2>
            <p className="text-ivory/65 mt-6 max-w-xl text-sm leading-7">
              Halal Shoot creates Shariah-compliant video solutions to help
              brands grow and connect with their audiences through storytelling.
            </p>
            {visibleStats.length > 0 && (
              <dl className="border-ivory/15 mt-10 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-4">
                {visibleStats.map((stat) => (
                  <div key={stat.id}>
                    <dt className="font-display text-3xl tracking-tight text-brand-lime">
                      {stat.value}
                    </dt>
                    <dd className="text-ivory/55 mt-2 text-xs leading-5">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div>
            <p className="mb-5 font-mono text-[10px] tracking-[0.18em] text-brand-lime uppercase">
              What we stand for
            </p>
            <h3 className="text-ivory mb-7 font-display text-2xl tracking-tight sm:text-3xl">
              Three things we never compromise.
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {visibleValues.map((value, index) => {
                const Icon = valueIcons[index] ?? Aperture

                return (
                  <article
                    className="border-ivory/12 border bg-card/60 p-5"
                    key={value.id}
                  >
                    <Icon
                      aria-hidden="true"
                      className="mb-5 text-brand-lime"
                      size={19}
                      strokeWidth={1.5}
                    />
                    <h4 className="text-ivory font-display text-lg leading-5">
                      {value.title}
                    </h4>
                    <p className="text-ivory/55 mt-3 text-xs leading-5">
                      {value.description}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

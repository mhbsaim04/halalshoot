import { Aperture, HeartHandshake, TrendingUp } from "lucide-react"

import { SceneLabel } from "@/components/brand/scene-label"
import { stats } from "@/content/stats"
import { values } from "@/content/values"
import { copy, type Locale } from "@/content/locales"

const valueIcons = [HeartHandshake, Aperture, TrendingUp]

export function About({ locale }: { locale: Locale }) {
  const text = copy[locale].about
  const visibleStats = stats.filter((stat) => stat.visible)
  const visibleValues = values.filter((value) => value.visible)

  return (
    <section
      aria-labelledby="about-title"
      className="border-b border-ivory/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="about"
    >
      <div className="mx-auto max-w-[1320px]">
        <SceneLabel number="04" sceneWord={locale === "bn" ? "দৃশ্য" : "Scene"}>
          {text.scene}
        </SceneLabel>
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <h1
              className="font-display text-4xl leading-[1.04] tracking-[-0.05em] text-ivory sm:text-6xl"
              id="about-title"
            >
              {text.headlineFirst}
              <br />
              {text.headlineSecond}
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-ivory/65">
              {text.description}
            </p>
            {visibleStats.length > 0 && (
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ivory/15 pt-6 sm:grid-cols-4">
                {visibleStats.map((stat) => (
                  <div key={stat.id}>
                    <dt className="font-display text-3xl tracking-tight text-brand-lime">
                      {stat.value}
                    </dt>
                    <dd className="mt-2 text-xs leading-5 text-ivory/55">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div>
            <p className="mb-5 font-mono text-[10px] tracking-[0.18em] text-brand-lime uppercase">
              {text.valuesEyebrow}
            </p>
            <h3 className="mb-7 font-display text-2xl tracking-tight text-ivory sm:text-3xl">
              {text.valuesTitle}
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {visibleValues.map((value, index) => {
                const Icon = valueIcons[index] ?? Aperture

                return (
                  <article
                    className="border border-ivory/12 bg-card/60 p-5"
                    key={value.id}
                  >
                    <Icon
                      aria-hidden="true"
                      className="mb-5 text-brand-lime"
                      size={19}
                      strokeWidth={1.5}
                    />
                    <h4 className="font-display text-lg leading-5 text-ivory">
                      {text.values[value.id].title}
                    </h4>
                    <p className="mt-3 text-xs leading-5 text-ivory/55">
                      {text.values[value.id].description}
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

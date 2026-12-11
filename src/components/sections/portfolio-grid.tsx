"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Play, X } from "lucide-react"

import { SceneLabel } from "@/components/brand/scene-label"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { portfolioCategories, portfolioWorkTypes } from "@/lib/content-types"
import { copy, type Locale } from "@/content/locales"
import type {
  PortfolioCategoryFilter,
  PortfolioItem,
  PortfolioWorkType,
} from "@/lib/content-types"

export function PortfolioGrid({
  items,
  playlists,
  locale,
}: {
  items: readonly PortfolioItem[]
  playlists: { production: string; editing: string }
  locale: Locale
}) {
  const text = copy[locale].portfolio
  const [workType, setWorkType] = useState<PortfolioWorkType>("production")
  const [category, setCategory] = useState<PortfolioCategoryFilter>("All")
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const portfolioButtonRef = useRef<HTMLButtonElement>(null)
  const visibleItems = items.filter(
    (item) =>
      item.workType === workType &&
      (category === "All" || item.category === category)
  )

  useEffect(() => {
    if (!selectedItem) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      event.preventDefault()
      setSelectedItem(null)
    }

    window.addEventListener("keydown", closeOnEscape, true)
    return () => window.removeEventListener("keydown", closeOnEscape, true)
  }, [selectedItem])

  return (
    <section
      aria-labelledby="portfolio-title"
      className="border-b border-ivory/10 bg-[#080d0b] px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="portfolio"
    >
      <div className="mx-auto max-w-[1320px]">
        <SceneLabel number="03" sceneWord={locale === "bn" ? "দৃশ্য" : "Scene"}>
          {text.scene}
        </SceneLabel>
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h1
              className="font-display text-4xl leading-none tracking-[-0.05em] text-ivory sm:text-6xl"
              id="portfolio-title"
            >
              {text.title}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-ivory/60">
              {text.description}
            </p>
          </div>
          <div className="grid gap-4 md:justify-items-end">
            <fieldset className="m-0 flex flex-wrap gap-2 border-0 p-0">
              <legend className="sr-only">{text.workTypeFilter}</legend>
              {portfolioWorkTypes.map((itemWorkType) => (
                <button
                  aria-pressed={workType === itemWorkType}
                  className={`min-h-11 rounded-sm border px-4 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime ${
                    workType === itemWorkType
                      ? "border-brand-lime bg-brand-lime text-brand-teal"
                      : "border-ivory/20 text-ivory/60 hover:border-brand-lime/60 hover:text-ivory"
                  }`}
                  key={itemWorkType}
                  onClick={() => setWorkType(itemWorkType)}
                  type="button"
                >
                  {text.workTypes[itemWorkType]}
                </button>
              ))}
            </fieldset>
            <fieldset className="m-0 flex flex-wrap gap-2 border-0 p-0">
              <legend className="sr-only">{text.filter}</legend>
              {portfolioCategories.map((itemCategory) => (
                <button
                  aria-pressed={category === itemCategory}
                  className={`min-h-10 rounded-full border px-4 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime ${
                    category === itemCategory
                      ? "border-brand-lime bg-brand-lime text-brand-teal"
                      : "border-ivory/20 text-ivory/60 hover:border-brand-lime/60 hover:text-ivory"
                  }`}
                  key={itemCategory}
                  onClick={() => setCategory(itemCategory)}
                  type="button"
                >
                  {text.categories[itemCategory]}
                </button>
              ))}
            </fieldset>
          </div>
        </div>

        <div className="mb-5">
          <h2 className="font-display text-xl tracking-[-0.03em] text-ivory">
            {text.workTypes[workType]}
          </h2>
          <p className="mt-1 text-sm leading-6 text-ivory/55">
            {text.workDescriptions[workType]}
          </p>
        </div>

        {visibleItems.length ? (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <li key={item.id}>
                <button
                  aria-label={`${text.openVideo}: ${item.title}`}
                  className="portfolio-card group relative block aspect-video w-full overflow-hidden border border-ivory/10 bg-card text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
                  onClick={(event) => {
                    portfolioButtonRef.current = event.currentTarget
                    setSelectedItem(item)
                  }}
                  type="button"
                >
                  <Image
                    alt=""
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    src={item.thumbnail}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid size-12 place-items-center rounded-full border border-ivory/70 bg-black/30 text-ivory backdrop-blur-sm transition-colors group-hover:border-brand-lime group-hover:bg-brand-lime group-hover:text-brand-teal">
                      <Play aria-hidden="true" fill="currentColor" size={16} />
                    </span>
                  </span>
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                    <span>
                      <span
                        className="block font-display text-base text-ivory"
                        lang="en"
                      >
                        {item.title}
                      </span>
                      <span className="mt-1 block font-mono text-[9px] tracking-[0.12em] text-brand-lime uppercase">
                        {text.categories[item.category]}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mb-1 shrink-0 text-ivory/60"
                      size={16}
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p
            aria-live="polite"
            className="border border-dashed border-ivory/20 px-6 py-12 text-center text-sm text-ivory/60"
          >
            {text.noProjects}
          </p>
        )}

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          <a
            className="inline-flex min-h-11 items-center gap-2 font-mono text-[10px] tracking-[0.1em] text-ivory/65 uppercase hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
            href={playlists.production}
            rel="noopener noreferrer"
            target="_blank"
          >
            {text.production} <ArrowUpRight aria-hidden="true" size={14} />
          </a>
          <a
            className="inline-flex min-h-11 items-center gap-2 font-mono text-[10px] tracking-[0.1em] text-ivory/65 uppercase hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
            href={playlists.editing}
            rel="noopener noreferrer"
            target="_blank"
          >
            {text.editing} <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>

        <Dialog
          onOpenChange={(open) => {
            if (!open) setSelectedItem(null)
          }}
          open={selectedItem !== null}
        >
          <DialogContent
            className="w-[calc(100%-1rem)] max-w-5xl border border-ivory/15 bg-[#050807] p-3 text-ivory sm:p-5"
            finalFocus={portfolioButtonRef}
            initialFocus={closeButtonRef}
            showCloseButton={false}
          >
            <DialogClose
              className="absolute top-3 right-3 z-10 grid size-8 place-items-center rounded-sm bg-background/80 text-ivory hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
              render={
                <button
                  aria-label="Close video"
                  ref={closeButtonRef}
                  type="button"
                />
              }
            >
              <X aria-hidden="true" size={16} />
            </DialogClose>
            {selectedItem && (
              <>
                <DialogTitle
                  className="pr-10 font-display text-lg leading-6 text-ivory sm:text-xl"
                  lang="en"
                >
                  {selectedItem.title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  {text.player} {selectedItem.title}
                </DialogDescription>
                <div className="aspect-video overflow-hidden bg-black">
                  <iframe
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    className="size-full border-0"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    src={`https://www.youtube-nocookie.com/embed/${selectedItem.videoId}?rel=0`}
                    title={`${selectedItem.title} video`}
                  />
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}

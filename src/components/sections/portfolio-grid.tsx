"use client"

import Image from "next/image"
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react"
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { copy } from "@/content/copy"
import { socialLinks } from "@/content/social"
import {
  portfolioWorkTypes,
  type PortfolioCategoryFilter,
  type PortfolioItem,
  type PortfolioWorkType,
} from "@/lib/content-types"

const INITIAL_ITEM_COUNT = 12
const LOAD_MORE_COUNT = 12

function getTitleLang(text: string): "bn" | "en" {
  return /[\u0980-\u09FF]/.test(text) ? "bn" : "en"
}

function PortfolioCard({
  item,
  featured,
  text,
  observeCard,
  onSelect,
}: {
  item: PortfolioItem
  featured: boolean
  text: (typeof copy)["portfolio"]
  observeCard: (element: HTMLButtonElement | null) => void
  onSelect: (item: PortfolioItem, event: MouseEvent<HTMLButtonElement>) => void
}) {
  const [imageFailed, setImageFailed] = useState(false)

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "mouse") return

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    event.currentTarget.style.setProperty(
      "--portfolio-tilt-x",
      `${((0.5 - y) * 4).toFixed(2)}deg`
    )
    event.currentTarget.style.setProperty(
      "--portfolio-tilt-y",
      `${((x - 0.5) * 4).toFixed(2)}deg`
    )
    event.currentTarget.style.setProperty(
      "--portfolio-cursor-x",
      `${(x * 100).toFixed(1)}%`
    )
    event.currentTarget.style.setProperty(
      "--portfolio-cursor-y",
      `${(y * 100).toFixed(1)}%`
    )
  }

  function handlePointerLeave(event: PointerEvent<HTMLButtonElement>) {
    event.currentTarget.style.setProperty("--portfolio-tilt-x", "0deg")
    event.currentTarget.style.setProperty("--portfolio-tilt-y", "0deg")
  }

  return (
    <li data-featured={featured || undefined}>
      <article className="group min-w-0">
        <button
          aria-label={`${text.openVideo}: ${item.title}`}
          className="portfolio-card group/card relative block aspect-video w-full overflow-hidden border border-ivory/10 bg-[#0b1210] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
          onClick={(event) => onSelect(item, event)}
          onPointerLeave={handlePointerLeave}
          onPointerMove={handlePointerMove}
          ref={observeCard}
          type="button"
        >
          {!imageFailed ? (
            <Image
              alt=""
              className="object-cover transition-transform duration-500 group-hover/card:scale-[1.045]"
              fill
              onError={() => setImageFailed(true)}
              sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) calc((100vw - 6rem) / 2), (max-width: 1439px) calc((100vw - 10rem) / 3), 427px"
              src={item.thumbnail}
            />
          ) : (
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#183329_0%,#09110e_55%,#050807_100%)]"
            />
          )}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"
          />
          <span className="absolute top-3 left-3 rounded-sm bg-[#071b2f]/90 px-2 py-1 font-mono text-[9px] tracking-[0.12em] text-brand-lime uppercase">
            {text.categories[item.category]}
          </span>
          <span
            aria-hidden="true"
            className="portfolio-play-cursor absolute top-[var(--portfolio-cursor-y,50%)] left-[var(--portfolio-cursor-x,50%)] items-center gap-1.5 rounded-full border border-brand-lime/70 bg-ink/80 px-3 py-1.5 font-mono text-[9px] tracking-[0.16em] text-brand-lime uppercase backdrop-blur-md"
          >
            <Play aria-hidden="true" fill="currentColor" size={10} />
            Play
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 bg-[linear-gradient(var(--brand-lime),var(--brand-lime))_left_top/20px_1px,linear-gradient(var(--brand-lime),var(--brand-lime))_left_top/1px_20px,linear-gradient(var(--brand-lime),var(--brand-lime))_right_bottom/20px_1px,linear-gradient(var(--brand-lime),var(--brand-lime))_right_bottom/1px_20px] bg-no-repeat opacity-50 transition-opacity group-hover/card:opacity-100"
          />
        </button>
        <div className="mt-3">
          <h3
            className="font-display text-base leading-tight text-ivory"
            lang={getTitleLang(item.title)}
          >
            {item.title}
          </h3>
        </div>
      </article>
    </li>
  )
}

export function PortfolioGrid({
  items,
  playlists,
}: {
  items: readonly PortfolioItem[]
  playlists: { production: string; editing: string }
}) {
  const text = copy.portfolio
  const [workType, setWorkType] = useState<PortfolioWorkType>("production")
  const [category, setCategory] = useState<PortfolioCategoryFilter>("All")
  const [visibleCount, setVisibleCount] = useState(INITIAL_ITEM_COUNT)
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null)
  const [embedFailedVideoId, setEmbedFailedVideoId] = useState<string | null>(
    null
  )
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const portfolioButtonRef = useRef<HTMLButtonElement>(null)
  const visibleObserverRef = useRef<IntersectionObserver | null>(null)

  const categories = useMemo(
    (): PortfolioCategoryFilter[] => [
      "All",
      ...Array.from(new Set(items.map((item) => item.category))),
    ],
    [items]
  )
  const filteredItems = useMemo(
    () =>
      items.filter(
        (item) =>
          item.workType === workType &&
          (category === "All" || item.category === category)
      ),
    [category, items, workType]
  )
  const shownItems = filteredItems.slice(0, visibleCount)
  const selectedIndex = selectedItem
    ? filteredItems.findIndex((item) => item.id === selectedItem.id)
    : -1
  const youtubeChannel = socialLinks.find((link) => link.id === "youtube")

  const observeCard = useCallback((element: HTMLButtonElement | null) => {
    if (!element) return

    if (!("IntersectionObserver" in window)) {
      element.dataset.visible = "true"
      return
    }

    if (!visibleObserverRef.current) {
      visibleObserverRef.current = new IntersectionObserver(
        (entries, observer) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            ;(entry.target as HTMLButtonElement).dataset.visible = "true"
            observer.unobserve(entry.target)
          }
        },
        { rootMargin: "100px" }
      )
    }

    visibleObserverRef.current.observe(element)
  }, [])

  useEffect(
    () => () => {
      visibleObserverRef.current?.disconnect()
    },
    []
  )

  const embedFailed =
    selectedItem !== null && embedFailedVideoId === selectedItem.videoId

  useEffect(() => {
    if (!selectedItem) return

    function handleModalKeys(event: globalThis.KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      event.preventDefault()
      setSelectedItem((current) => {
        if (!current || filteredItems.length < 2) return current
        const index = filteredItems.findIndex((item) => item.id === current.id)
        const direction = event.key === "ArrowRight" ? 1 : -1
        const nextIndex =
          (index + direction + filteredItems.length) % filteredItems.length
        return filteredItems[nextIndex]
      })
    }

    window.addEventListener("keydown", handleModalKeys)
    return () => window.removeEventListener("keydown", handleModalKeys)
  }, [filteredItems, selectedItem])

  function handleCategoryKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex: number | undefined
    if (event.key === "ArrowRight") nextIndex = (index + 1) % categories.length
    if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + categories.length) % categories.length
    if (event.key === "Home") nextIndex = 0
    if (event.key === "End") nextIndex = categories.length - 1
    if (nextIndex === undefined) return

    event.preventDefault()
    setCategory(categories[nextIndex])
    setVisibleCount(INITIAL_ITEM_COUNT)
    document.getElementById(`portfolio-category-${nextIndex}`)?.focus()
  }

  function selectItem(
    item: PortfolioItem,
    event: MouseEvent<HTMLButtonElement>
  ) {
    portfolioButtonRef.current = event.currentTarget
    setSelectedItem(item)
  }

  function changeWorkType(nextWorkType: PortfolioWorkType) {
    setWorkType(nextWorkType)
    setCategory("All")
    setVisibleCount(INITIAL_ITEM_COUNT)
  }

  const activeCategoryIndex = categories.indexOf(category)

  return (
    <section
      aria-labelledby="portfolio-title"
      className="border-b border-ivory/10 bg-[#080d0b] px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="portfolio"
    >
      <div className="mx-auto max-w-[1320px]">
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
          <fieldset className="m-0 flex flex-wrap gap-2 border-0 p-0 md:justify-end">
            <legend className="sr-only">{text.workTypeFilter}</legend>
            {portfolioWorkTypes.map((itemWorkType) => (
              <button
                aria-pressed={workType === itemWorkType}
                className={`brand-sweep-button min-h-11 rounded-sm border px-4 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime ${
                  workType === itemWorkType
                    ? "border-brand-lime bg-brand-lime text-brand-teal"
                    : "border-ivory/20 text-ivory/60 hover:border-brand-lime/60 hover:text-ivory"
                }`}
                key={itemWorkType}
                onClick={() => changeWorkType(itemWorkType)}
                type="button"
              >
                <span aria-hidden="true" className="brand-sweep-button__fill" />
                <span className="brand-sweep-button__content">
                  {text.workTypes[itemWorkType]}
                </span>
              </button>
            ))}
          </fieldset>
        </div>

        <div className="mb-7 overflow-x-auto pb-2">
          <div
            aria-label={text.filter}
            className="portfolio-tabs relative"
            role="tablist"
          >
            <span
              aria-hidden="true"
              className="portfolio-tabs__indicator"
              style={
                {
                  left: `${(activeCategoryIndex / categories.length) * 100}%`,
                  width: `${100 / categories.length}%`,
                } as CSSProperties
              }
            />
            {categories.map((itemCategory, index) => {
              const count = items.filter(
                (item) =>
                  item.workType === workType &&
                  (itemCategory === "All" || item.category === itemCategory)
              ).length

              return (
                <button
                  aria-controls="portfolio-grid-panel"
                  aria-selected={category === itemCategory}
                  className="portfolio-tab"
                  id={`portfolio-category-${index}`}
                  key={itemCategory}
                  onClick={() => {
                    setCategory(itemCategory)
                    setVisibleCount(INITIAL_ITEM_COUNT)
                  }}
                  onKeyDown={(event) => handleCategoryKeyDown(event, index)}
                  role="tab"
                  tabIndex={category === itemCategory ? 0 : -1}
                  type="button"
                >
                  <span>
                    {itemCategory === "All"
                      ? text.categories.All
                      : text.categories[itemCategory]}
                  </span>
                  <span
                    aria-label={`${count} projects`}
                    className="portfolio-tab__count"
                  >
                    {count}
                  </span>
                </button>
              )
            })}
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

        <div
          aria-labelledby={`portfolio-category-${activeCategoryIndex}`}
          id="portfolio-grid-panel"
          role="tabpanel"
          tabIndex={0}
        >
          {filteredItems.length ? (
            <>
              <ul className="portfolio-grid grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
                {shownItems.map((item, index) => (
                  <PortfolioCard
                    featured={item.featured === true || index === 0}
                    item={item}
                    key={item.id}
                    observeCard={observeCard}
                    onSelect={selectItem}
                    text={text}
                  />
                ))}
                {shownItems.length === filteredItems.length && (
                  <li className="portfolio-channel-tile">
                    <div className="flex h-full flex-col justify-between gap-6 border border-brand-lime/30 bg-[radial-gradient(ellipse_at_50%_0%,#183329_0%,#09110e_55%,#050807_100%)] p-6 sm:p-8">
                      <div>
                        <p className="font-mono text-[9px] tracking-[0.16em] text-brand-lime uppercase">
                          Halal Shoot / YouTube
                        </p>
                        <h3 className="mt-3 font-display text-2xl leading-tight text-ivory">
                          {text.moreOnYouTube}
                        </h3>
                      </div>
                      <div className="grid gap-3">
                        {youtubeChannel && (
                          <a
                            className="portfolio-channel-link"
                            href={youtubeChannel.href}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            {text.youtubeChannel}
                            <ArrowRight aria-hidden="true" size={14} />
                          </a>
                        )}
                        <a
                          className="portfolio-channel-link"
                          href={playlists.production}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {text.production}
                          <ArrowRight aria-hidden="true" size={14} />
                        </a>
                        <a
                          className="portfolio-channel-link"
                          href={playlists.editing}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {text.editing}
                          <ArrowRight aria-hidden="true" size={14} />
                        </a>
                      </div>
                    </div>
                  </li>
                )}
              </ul>

              {shownItems.length < filteredItems.length && (
                <div className="mt-8 flex flex-col items-center gap-2">
                  <button
                    className="brand-sweep-button min-h-11 border border-brand-lime bg-brand-lime px-5 font-mono text-[10px] tracking-[0.12em] text-brand-teal uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
                    onClick={() =>
                      setVisibleCount((count) =>
                        Math.min(count + LOAD_MORE_COUNT, filteredItems.length)
                      )
                    }
                    type="button"
                  >
                    <span
                      aria-hidden="true"
                      className="brand-sweep-button__fill"
                    />
                    <span className="brand-sweep-button__content">
                      {text.loadMore}
                    </span>
                  </button>
                  <span className="font-mono text-[9px] tracking-[0.1em] text-ivory/45 uppercase">
                    {text.showing} {shownItems.length} / {filteredItems.length}
                  </span>
                </div>
              )}
            </>
          ) : (
            <p
              aria-live="polite"
              className="border border-dashed border-ivory/20 px-6 py-12 text-center text-sm text-ivory/60"
            >
              {text.noProjects}
            </p>
          )}
        </div>

        <Dialog
          onOpenChange={(open) => {
            if (!open) setSelectedItem(null)
          }}
          open={selectedItem !== null}
        >
          <DialogContent
            className="max-h-[94svh] w-[calc(100%-1rem)] max-w-7xl overflow-y-auto border border-ivory/15 bg-[#050807] p-3 text-ivory sm:max-w-7xl sm:p-5"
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
                  lang={getTitleLang(selectedItem.title)}
                >
                  {selectedItem.title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  {text.player} {selectedItem.title}
                </DialogDescription>
                <div className="aspect-video overflow-hidden bg-black">
                  <iframe
                    allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    className="size-full border-0"
                    key={selectedItem.videoId}
                    loading="eager"
                    onError={() => setEmbedFailedVideoId(selectedItem.videoId)}
                    referrerPolicy="strict-origin-when-cross-origin"
                    src={`https://www.youtube-nocookie.com/embed/${selectedItem.videoId}?rel=0&autoplay=1`}
                    title={`${selectedItem.title} video`}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 pt-3">
                  <p
                    className="text-xs text-ivory/60"
                    role={embedFailed ? "alert" : undefined}
                  >
                    {embedFailed ? text.embedUnavailable : text.embedFallback}
                  </p>
                  <a
                    className="font-mono text-[10px] tracking-[0.1em] text-brand-lime uppercase underline decoration-brand-lime/40 underline-offset-4 hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
                    href={`https://www.youtube.com/watch?v=${selectedItem.videoId}`}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {text.watchOnYouTube}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <button
                    aria-label={text.previous}
                    className="portfolio-modal-nav"
                    onClick={() =>
                      setSelectedItem(
                        filteredItems[
                          (selectedIndex - 1 + filteredItems.length) %
                            filteredItems.length
                        ]
                      )
                    }
                    type="button"
                  >
                    <ArrowLeft aria-hidden="true" size={16} />
                    {text.previous}
                  </button>
                  <span className="font-mono text-[9px] tracking-[0.12em] text-ivory/45 uppercase">
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>
                  <button
                    aria-label={text.next}
                    className="portfolio-modal-nav"
                    onClick={() =>
                      setSelectedItem(
                        filteredItems[
                          (selectedIndex + 1) % filteredItems.length
                        ]
                      )
                    }
                    type="button"
                  >
                    {text.next}
                    <ArrowRight aria-hidden="true" size={16} />
                  </button>
                </div>
                {selectedItem.description && (
                  <p
                    className="border-t border-ivory/10 pt-3 text-xs leading-5 whitespace-pre-line text-ivory/70"
                    lang={getTitleLang(selectedItem.description)}
                  >
                    {selectedItem.description}
                  </p>
                )}
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}

"use client"

import Image from "next/image"
import { useSearchParams } from "next/navigation"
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
import { ArrowLeft, ArrowRight, Play, Search, X } from "lucide-react"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { copy } from "@/content/copy"
import { sortByPortfolioPriority } from "@/content/portfolio"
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

function getEmbedSrc(item: PortfolioItem): string {
  if (item.videoSource === "facebook") {
    const href = encodeURIComponent(
      `https://www.facebook.com/reel/${item.videoId}`
    )
    return `https://www.facebook.com/plugins/video.php?height=314&href=${href}&show_text=false&width=560&t=0`
  }

  return `https://www.youtube-nocookie.com/embed/${item.videoId}?rel=0&autoplay=1`
}

function getWatchUrl(item: PortfolioItem): string {
  if (item.link) return item.link
  if (item.videoSource === "facebook") {
    return `https://www.facebook.com/reel/${item.videoId}`
  }

  return `https://www.youtube.com/watch?v=${item.videoId}`
}

function PortfolioCard({
  item,
  index,
  featured,
  text,
  observeCard,
  onSelect,
}: {
  item: PortfolioItem
  index: number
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
          className="portfolio-card group/card relative block aspect-video w-full overflow-hidden rounded-2xl border border-ivory/10 bg-[#0b1210] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
          onClick={(event) => onSelect(item, event)}
          onPointerLeave={handlePointerLeave}
          onPointerMove={handlePointerMove}
          ref={observeCard}
          style={
            { "--portfolio-delay": `${(index % 6) * 60}ms` } as CSSProperties
          }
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
          <span className="absolute top-3 left-3 flex flex-col items-start gap-1.5">
            {item.categories.map((itemCategory) => (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-ivory uppercase backdrop-blur-md"
                key={itemCategory}
              >
                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-brand-lime"
                />
                {text.categories[itemCategory]}
              </span>
            ))}
          </span>
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-brand-lime/50 bg-black/45 text-brand-lime shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition duration-300 group-hover/card:scale-110 group-hover/card:bg-brand-lime group-hover/card:text-brand-teal sm:size-16"
          >
            <span className="portfolio-play-ring absolute inset-0 rounded-full border border-brand-lime/60" />
            <span className="portfolio-play-ring absolute inset-0 rounded-full border border-brand-lime/60 [animation-delay:0.9s]" />
            <Play
              aria-hidden="true"
              className="ml-0.5"
              fill="currentColor"
              size={20}
            />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 bg-[linear-gradient(var(--brand-lime),var(--brand-lime))_left_top/20px_1px,linear-gradient(var(--brand-lime),var(--brand-lime))_left_top/1px_20px,linear-gradient(var(--brand-lime),var(--brand-lime))_right_bottom/20px_1px,linear-gradient(var(--brand-lime),var(--brand-lime))_right_bottom/1px_20px] bg-no-repeat opacity-50 transition-opacity group-hover/card:opacity-100"
          />
        </button>
        <div className="mt-3.5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3
              className="font-display text-base leading-tight text-ivory transition-colors duration-300 group-hover:text-brand-lime"
              lang={getTitleLang(item.title)}
            >
              {item.title}
            </h3>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2 font-mono text-[9px] tracking-[0.12em] text-ivory/45 uppercase">
              <span>
                {item.categories
                  .map((itemCategory) => text.categories[itemCategory])
                  .join(" • ")}
              </span>
              <span aria-hidden="true" className="text-brand-lime/70">
                •
              </span>
              <span>{text.workTypes[item.workType]}</span>
            </p>
          </div>
          <span
            aria-hidden="true"
            className="shrink-0 pt-0.5 font-mono text-[10px] tracking-[0.1em] text-brand-lime/70 tabular-nums"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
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
  const searchParams = useSearchParams()

  const categories = useMemo(
    (): PortfolioCategoryFilter[] => [
      "All",
      ...Array.from(new Set(items.flatMap((item) => [...item.categories]))),
    ],
    [items]
  )

  // Deep links from the Services cards preselect the work type / category,
  // e.g. /portfolio?workType=editing or ?workType=production&category=Podcast.
  const requestedCategory = searchParams.get("category")
  const [workType, setWorkType] = useState<PortfolioWorkType>(() =>
    searchParams.get("workType") === "editing" ? "editing" : "production"
  )
  const [category, setCategory] = useState<PortfolioCategoryFilter>(() =>
    requestedCategory &&
    categories.includes(requestedCategory as PortfolioCategoryFilter)
      ? (requestedCategory as PortfolioCategoryFilter)
      : "All"
  )
  const [query, setQuery] = useState("")
  const [visibleCount, setVisibleCount] = useState(INITIAL_ITEM_COUNT)
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null)
  const [embedFailedVideoId, setEmbedFailedVideoId] = useState<string | null>(
    null
  )
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const portfolioButtonRef = useRef<HTMLButtonElement>(null)
  const visibleObserverRef = useRef<IntersectionObserver | null>(null)

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return sortByPortfolioPriority(
      items.filter(
        (item) =>
          item.workType === workType &&
          (category === "All" || item.categories.includes(category)) &&
          (normalizedQuery === "" ||
            item.title.toLowerCase().includes(normalizedQuery))
      ),
      workType
    )
  }, [category, items, query, workType])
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
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] text-brand-lime uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-brand-lime/70" />
              {text.eyebrow}
            </p>
            <h1
              className="font-display text-5xl leading-[0.98] tracking-[-0.04em] text-ivory sm:text-6xl lg:text-7xl"
              id="portfolio-title"
            >
              {text.title.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="text-brand-lime italic">
                {text.title.split(" ").pop()}
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-ivory/60">
              {text.description}
            </p>
          </div>
          <fieldset className="m-0 flex shrink-0 flex-wrap gap-1 self-start rounded-full border border-ivory/12 bg-ivory/[0.04] p-1 md:self-auto">
            <legend className="sr-only">{text.workTypeFilter}</legend>
            {portfolioWorkTypes.map((itemWorkType) => (
              <button
                aria-pressed={workType === itemWorkType}
                className={`min-h-10 rounded-full px-4 font-mono text-[10px] tracking-[0.08em] uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime ${
                  workType === itemWorkType
                    ? "bg-brand-lime font-semibold text-brand-teal shadow-[0_6px_18px_rgba(182,255,130,0.25)]"
                    : "text-ivory/60 hover:text-ivory"
                }`}
                key={itemWorkType}
                onClick={() => changeWorkType(itemWorkType)}
                type="button"
              >
                {text.workTypes[itemWorkType]}
              </button>
            ))}
          </fieldset>
        </div>

        <div className="-mx-6 mb-7 border-y border-ivory/10 bg-[#080d0b]/90 px-6 py-3 backdrop-blur-md sm:-mx-10 sm:px-10 lg:-mx-16 lg:px-16">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-3">
            <div className="min-w-0">
              <div
                aria-label={text.filter}
                className="portfolio-tabs relative"
                role="tablist"
              >
                {categories.map((itemCategory, index) => {
                  const count = items.filter(
                    (item) =>
                      item.workType === workType &&
                      (itemCategory === "All" ||
                        item.categories.includes(itemCategory))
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
            <div className="relative w-full shrink-0 lg:w-80 lg:self-end">
              <label className="sr-only" htmlFor="portfolio-search">
                {text.searchPlaceholder}
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ivory/45"
              />
              <input
                className="min-h-11 w-full rounded-full border border-ivory/15 bg-ivory/[0.04] pr-10 pl-10 text-sm text-ivory transition placeholder:text-ivory/35 hover:border-ivory/30 focus:border-brand-lime/60 focus:ring-2 focus:ring-brand-lime/30 focus:outline-none"
                id="portfolio-search"
                onChange={(event) => {
                  setQuery(event.target.value)
                  setVisibleCount(INITIAL_ITEM_COUNT)
                }}
                placeholder={text.searchPlaceholder}
                type="search"
                value={query}
              />
              {query && (
                <button
                  aria-label={text.clearSearch}
                  className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-ivory/60 transition hover:bg-ivory/10 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
                  onClick={() => {
                    setQuery("")
                    setVisibleCount(INITIAL_ITEM_COUNT)
                  }}
                  type="button"
                >
                  <X aria-hidden="true" size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl tracking-[-0.03em] text-ivory">
              {text.workTypes[workType]}
            </h2>
            <p className="mt-1 text-sm leading-6 text-ivory/55">
              {text.workDescriptions[workType]}
            </p>
          </div>
          <p
            aria-live="polite"
            className="font-mono text-[10px] tracking-[0.12em] text-ivory/45 uppercase"
          >
            <span className="text-brand-lime tabular-nums">
              {filteredItems.length}
            </span>{" "}
            {text.projects}
            {query.trim() && <> · “{query.trim()}”</>}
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
              <ul className="portfolio-grid grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3">
                {shownItems.map((item, index) => (
                  <PortfolioCard
                    featured={item.featured === true || index === 0}
                    index={index}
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
                <div className="mt-10 flex flex-col items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="h-1 w-56 max-w-full overflow-hidden rounded-full bg-ivory/10"
                  >
                    <div
                      className="h-full rounded-full bg-brand-lime transition-all duration-500"
                      style={{
                        width: `${(shownItems.length / Math.max(filteredItems.length, 1)) * 100}%`,
                      }}
                    />
                  </div>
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
            <div
              aria-live="polite"
              className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-ivory/20 px-6 py-14 text-center"
            >
              <p className="text-sm text-ivory/60">
                {query.trim() ? text.noSearchResults : text.noProjects}
              </p>
              {query.trim() && (
                <button
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-brand-lime/50 px-4 font-mono text-[10px] tracking-[0.1em] text-brand-lime uppercase transition hover:bg-brand-lime/10 focus-visible:outline-2 focus-visible:outline-brand-lime"
                  onClick={() => {
                    setQuery("")
                    setVisibleCount(INITIAL_ITEM_COUNT)
                  }}
                  type="button"
                >
                  <X aria-hidden="true" size={13} />
                  {text.clearSearch}
                </button>
              )}
            </div>
          )}
        </div>

        <div className="mt-16 flex flex-col items-start gap-6 rounded-3xl border border-brand-lime/20 bg-[radial-gradient(ellipse_at_15%_0%,rgba(182,255,130,0.13),transparent_55%),linear-gradient(135deg,rgba(242,241,233,0.05),transparent)] p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-2xl tracking-[-0.02em] text-ivory sm:text-3xl">
              {text.ctaTitle}
            </h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-ivory/60">
              {text.ctaDescription}
            </p>
          </div>
          <WhatsAppButton
            className="shrink-0 rounded-full"
            label={text.whatsappCta}
            message={copy.whatsapp.generic}
          />
        </div>

        <Dialog
          onOpenChange={(open) => {
            if (!open) setSelectedItem(null)
          }}
          open={selectedItem !== null}
        >
          <DialogContent
            className="max-h-[94svh] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto rounded-3xl border border-ivory/15 bg-[#050807] p-4 text-ivory shadow-[0_32px_90px_rgba(0,0,0,0.65)] sm:max-w-4xl sm:p-6"
            finalFocus={portfolioButtonRef}
            initialFocus={closeButtonRef}
            showCloseButton={false}
          >
            <DialogClose
              className="absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full border border-ivory/20 bg-black/60 text-ivory backdrop-blur-md transition hover:border-brand-lime/60 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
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
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-2 pr-12">
                  {selectedItem.categories.map((itemCategory) => (
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border border-brand-lime/40 bg-brand-lime/10 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-brand-lime uppercase"
                      key={itemCategory}
                    >
                      <span
                        aria-hidden="true"
                        className="size-1 rounded-full bg-brand-lime"
                      />
                      {text.categories[itemCategory]}
                    </span>
                  ))}
                  <span className="inline-flex items-center rounded-full border border-ivory/20 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-ivory/70 uppercase">
                    {text.workTypes[selectedItem.workType]}
                  </span>
                </div>
                <DialogTitle
                  className="pr-12 font-display text-lg leading-6 text-ivory sm:text-2xl"
                  lang={getTitleLang(selectedItem.title)}
                >
                  {selectedItem.title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  {text.player} {selectedItem.title}
                </DialogDescription>
                <div className="aspect-video max-h-[44svh] w-full overflow-hidden rounded-2xl bg-black">
                  <iframe
                    allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="size-full border-0"
                    key={`${selectedItem.videoSource}-${selectedItem.videoId}`}
                    loading="eager"
                    onError={() => setEmbedFailedVideoId(selectedItem.videoId)}
                    referrerPolicy="strict-origin-when-cross-origin"
                    src={getEmbedSrc(selectedItem)}
                    title={`${selectedItem.title} video`}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="h-1 overflow-hidden rounded-full bg-ivory/10"
                >
                  <div
                    className="h-full rounded-full bg-brand-lime transition-all duration-300"
                    style={{
                      width: `${((selectedIndex + 1) / Math.max(filteredItems.length, 1)) * 100}%`,
                    }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 pt-4">
                  <p
                    className="text-xs text-ivory/60"
                    role={embedFailed ? "alert" : undefined}
                  >
                    {embedFailed
                      ? selectedItem.videoSource === "facebook"
                        ? text.embedUnavailableFacebook
                        : text.embedUnavailable
                      : text.embedFallback}
                  </p>
                  <a
                    className="font-mono text-[10px] tracking-[0.1em] text-brand-lime uppercase underline decoration-brand-lime/40 underline-offset-4 hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
                    href={getWatchUrl(selectedItem)}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {selectedItem.videoSource === "facebook"
                      ? text.watchOnFacebook
                      : text.watchOnYouTube}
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
                <div className="flex flex-col gap-3 border-t border-ivory/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-5 text-ivory/55">
                    {text.ctaDescription}
                  </p>
                  <WhatsAppButton
                    className="shrink-0 rounded-full"
                    label={text.requestSimilar}
                    message={`Hello Halal Shoot, I would like a video similar to "${selectedItem.title}".`}
                    variant="outline"
                  />
                </div>
                {selectedItem.description && (
                  <p
                    className="border-t border-ivory/10 pt-4 text-xs leading-5 whitespace-pre-line text-ivory/70"
                    lang={getTitleLang(selectedItem.description)}
                  >
                    {selectedItem.description}
                  </p>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}

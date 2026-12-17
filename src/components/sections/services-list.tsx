"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState, type MouseEvent } from "react"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Aperture,
  Camera,
  Check,
  Clapperboard,
  Expand,
  Lightbulb,
  Megaphone,
  Mic2,
  Minus,
  Play,
  Plus,
  Scissors,
  Share2,
  Sparkles,
  X,
} from "lucide-react"

import { Reveal } from "@/components/creative/reveal"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { copy } from "@/content/copy"
import type {
  Service,
  ServiceGroupId,
  ServiceId,
  ServiceMedia,
} from "@/lib/content-types"
import { cn } from "@/lib/utils"

export interface ServiceGroup {
  id: ServiceGroupId
  label: string
  badge?: string
  items: readonly { service: Service; index: number }[]
}

const serviceIcons: Record<Service["icon"], typeof Aperture> = {
  studio: Aperture,
  camera: Camera,
  production: Clapperboard,
  editing: Scissors,
  podcast: Mic2,
  equipment: Lightbulb,
  event: Camera,
  ads: Megaphone,
  social: Share2,
}

type GroupFilter = "all" | ServiceGroupId

interface LightboxState {
  items: readonly ServiceMedia[]
  index: number
  title: string
}

export function ServicesList({ groups }: { groups: readonly ServiceGroup[] }) {
  const text = copy.services
  const [activeGroup, setActiveGroup] = useState<GroupFilter>("all")
  const [expandedIds, setExpandedIds] = useState<Set<ServiceId>>(
    () => new Set()
  )
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const mediaTriggerRef = useRef<HTMLButtonElement | null>(null)

  const groupOrder = new Map(groups.map((group, index) => [group.id, index]))
  const visibleGroups =
    activeGroup === "all"
      ? groups
      : groups.filter((group) => group.id === activeGroup)
  const visibleCount = visibleGroups.reduce(
    (total, group) => total + group.items.length,
    0
  )
  const activeMedia = lightbox ? lightbox.items[lightbox.index] : null

  useEffect(() => {
    if (!lightbox) return

    function handleKeys(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault()
        setLightbox(null)
        return
      }

      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      event.preventDefault()
      setLightbox((current) => {
        if (!current || current.items.length < 2) return current
        const direction = event.key === "ArrowRight" ? 1 : -1
        const nextIndex =
          (current.index + direction + current.items.length) %
          current.items.length
        return { ...current, index: nextIndex }
      })
    }

    window.addEventListener("keydown", handleKeys, true)
    return () => window.removeEventListener("keydown", handleKeys, true)
  }, [lightbox])

  function toggleService(id: ServiceId) {
    setExpandedIds((previous) => {
      const next = new Set(previous)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  function openMedia(
    title: string,
    items: readonly ServiceMedia[],
    index: number,
    trigger: HTMLButtonElement
  ) {
    mediaTriggerRef.current = trigger
    setLightbox({ items, index, title })
  }

  function turnLightbox(direction: number) {
    setLightbox((current) => {
      if (!current) return current
      const nextIndex =
        (current.index + direction + current.items.length) %
        current.items.length
      return { ...current, index: nextIndex }
    })
  }

  function selectGroup(nextGroup: GroupFilter) {
    setActiveGroup(nextGroup)
    setExpandedIds(new Set())
  }

  return (
    <>
      <div className="-mx-6 mb-10 border-y border-ivory/10 bg-[#080d0b]/90 px-6 py-3 backdrop-blur-md sm:-mx-10 sm:px-10 lg:-mx-16 lg:px-16">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            aria-label={text.filterLabel}
            className="flex min-w-0 flex-wrap gap-1.5"
            role="group"
          >
            <FilterPill
              active={activeGroup === "all"}
              count={groups.reduce(
                (total, group) => total + group.items.length,
                0
              )}
              label={text.allServices}
              onClick={() => selectGroup("all")}
            />
            {groups.map((group) => (
              <FilterPill
                active={activeGroup === group.id}
                count={group.items.length}
                key={group.id}
                label={group.label}
                onClick={() => selectGroup(group.id)}
              />
            ))}
          </div>
          <p
            aria-live="polite"
            className="font-mono text-[10px] tracking-[0.12em] text-ivory/45 uppercase"
          >
            <span className="text-brand-lime tabular-nums">{visibleCount}</span>{" "}
            {text.servicesLabel}
          </p>
        </div>
      </div>

      <div className="space-y-12 lg:space-y-16">
        {visibleGroups.map((group) => (
          <Reveal key={`${activeGroup}-${group.id}`}>
            <section aria-labelledby={`group-${group.id}`}>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-ivory/12 pb-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="font-mono text-[10px] tracking-[0.16em] text-brand-lime tabular-nums"
                  >
                    {String((groupOrder.get(group.id) ?? 0) + 1).padStart(
                      2,
                      "0"
                    )}
                  </span>
                  <h2
                    className="font-display text-2xl leading-none tracking-[-0.02em] text-ivory sm:text-[1.75rem]"
                    id={`group-${group.id}`}
                  >
                    {group.label}
                  </h2>
                  {group.badge && (
                    <span className="rounded-full border border-brand-lime/35 bg-brand-lime/10 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-brand-lime uppercase">
                      {group.badge}
                    </span>
                  )}
                </div>
                <span className="font-mono text-[10px] tracking-[0.12em] text-ivory/45 uppercase">
                  <span className="text-ivory/70 tabular-nums">
                    {group.items.length}
                  </span>{" "}
                  {text.servicesLabel}
                </span>
              </div>

              <div
                className={cn(
                  "grid items-start gap-4 lg:gap-5",
                  group.items.length > 1 && "sm:grid-cols-2"
                )}
              >
                {group.items.map(({ service, index }) => {
                  const Icon = serviceIcons[service.icon]
                  const serviceCopy = text.items[service.id]
                  const isExpanded = expandedIds.has(service.id)
                  const panelId = `service-panel-${service.id}`
                  const buttonId = `service-trigger-${service.id}`
                  const mediaItems: readonly ServiceMedia[] =
                    service.gallery && service.gallery.length > 0
                      ? service.gallery
                      : service.image
                        ? [
                            {
                              src: service.image,
                              alt: `${serviceCopy.title} details`,
                              title: serviceCopy.title,
                            },
                          ]
                        : []
                  const hasPanelContent =
                    (service.details && service.details.length > 0) ||
                    (service.process && service.process.length > 0) ||
                    (service.story && service.story.length > 0) ||
                    (service.pricing && service.pricing.length > 0) ||
                    (service.packages && service.packages.length > 0) ||
                    (service.packageDetails &&
                      service.packageDetails.length > 0) ||
                    mediaItems.length > 0

                  return (
                    <article
                      className={cn(
                        "group relative overflow-hidden rounded-2xl border bg-ivory/[0.025] transition duration-300",
                        "hover:border-ivory/25 hover:bg-ivory/[0.04] motion-safe:hover:-translate-y-0.5",
                        isExpanded
                          ? "border-brand-lime/40 bg-ivory/[0.045] shadow-[0_28px_70px_-40px_rgba(0,0,0,0.95)] hover:border-brand-lime/40"
                          : "border-ivory/12"
                      )}
                      data-expanded={isExpanded ? "true" : "false"}
                      key={service.id}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute -top-24 -right-16 size-48 rounded-full bg-brand-lime/10 blur-3xl transition-opacity duration-500",
                          isExpanded ? "opacity-100" : "opacity-0"
                        )}
                      />

                      <h3 className="relative z-10">
                        <button
                          aria-controls={panelId}
                          aria-expanded={isExpanded}
                          className="flex w-full flex-col gap-4 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand-lime sm:p-5"
                          id={buttonId}
                          onClick={() => toggleService(service.id)}
                          type="button"
                        >
                          <span className="flex w-full items-start justify-between gap-3">
                            <span className="grid size-11 place-items-center rounded-xl border border-brand-lime/25 bg-brand-lime/10 text-brand-lime shadow-[0_0_26px_-10px_rgba(182,255,130,0.65)] transition duration-300 group-hover:border-brand-lime/55 group-hover:bg-brand-lime/15">
                              <Icon
                                aria-hidden="true"
                                size={19}
                                strokeWidth={1.6}
                              />
                            </span>
                            <span className="flex items-center gap-2">
                              {service.price && (
                                <span className="rounded-full border border-brand-lime/35 bg-brand-lime/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-brand-lime">
                                  {service.price}
                                </span>
                              )}
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "grid size-9 shrink-0 place-items-center rounded-full border transition duration-300",
                                  isExpanded
                                    ? "border-brand-lime bg-brand-lime text-brand-teal"
                                    : "border-ivory/20 text-ivory/70 group-hover:border-brand-lime/60 group-hover:text-brand-lime"
                                )}
                              >
                                {isExpanded ? (
                                  <Minus size={15} />
                                ) : (
                                  <Plus size={15} />
                                )}
                              </span>
                            </span>
                          </span>

                          <span className="block">
                            <span className="block font-display text-[1.6rem] leading-[1.1] tracking-[-0.02em] text-ivory transition-colors group-hover:text-brand-lime sm:text-[1.75rem]">
                              {serviceCopy.title}
                            </span>
                            <span className="mt-2 block text-sm leading-6 text-ivory/60">
                              {serviceCopy.description}
                            </span>
                          </span>

                          <span className="mt-1 flex w-full items-center justify-between gap-3 border-t border-ivory/10 pt-3">
                            <span className="font-mono text-[9px] tracking-[0.14em] text-ivory/40 uppercase">
                              <span className="tabular-nums">
                                {String(index + 1).padStart(2, "0")}
                              </span>{" "}
                              · {group.label}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.14em] text-brand-lime/80 uppercase">
                              {isExpanded ? text.hideDetails : text.viewDetails}
                              <ArrowUpRight
                                aria-hidden="true"
                                className={cn(
                                  "size-3.5 transition-transform duration-300",
                                  isExpanded && "rotate-90"
                                )}
                              />
                            </span>
                          </span>
                        </button>
                      </h3>

                      <div
                        aria-hidden={!isExpanded}
                        aria-labelledby={buttonId}
                        className="service-disclosure__panel relative z-10"
                        data-expanded={isExpanded ? "true" : "false"}
                        id={panelId}
                        role="region"
                      >
                        <div className="service-disclosure__inner">
                          <div className="grid gap-5 px-4 pb-5 sm:px-5 sm:pb-6">
                            {hasPanelContent ? null : (
                              <p className="text-sm leading-6 text-ivory/60">
                                {serviceCopy.description}
                              </p>
                            )}

                            {service.story && service.story.length > 0 && (
                              <ul className="grid gap-2">
                                {service.story.map((point) => (
                                  <li
                                    className="rounded-xl border border-ivory/12 bg-ivory/[0.03] p-3.5 text-xs leading-5 text-ivory/70 sm:p-4"
                                    key={point.body}
                                  >
                                    {highlightStoryBody(
                                      point.body,
                                      point.highlight
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}

                            {service.details && service.details.length > 0 && (
                              <div>
                                <p className="font-mono text-[10px] tracking-[0.16em] text-brand-lime/80 uppercase">
                                  {text.included}
                                </p>
                                <ul className="mt-3 flex flex-wrap gap-2">
                                  {service.details.map((detail) => (
                                    <li
                                      className="inline-flex items-center gap-1.5 rounded-full border border-ivory/12 bg-ivory/[0.04] px-3 py-1.5 text-[11px] leading-none text-ivory/75"
                                      key={detail}
                                    >
                                      <Check
                                        aria-hidden="true"
                                        className="size-3 shrink-0 text-brand-lime"
                                      />
                                      {detail}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {service.packages &&
                              service.packages.length > 0 && (
                                <div>
                                  <p className="font-mono text-[10px] tracking-[0.16em] text-brand-lime/80 uppercase">
                                    {text.podcastPackages}
                                  </p>
                                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                                    {service.packages.map((pkg) => (
                                      <div
                                        className={cn(
                                          "rounded-xl border p-3.5 sm:p-4",
                                          pkg.featured
                                            ? "border-brand-lime/35 bg-brand-lime/[0.055]"
                                            : "border-ivory/12 bg-ivory/[0.03]"
                                        )}
                                        key={pkg.name}
                                      >
                                        <h4 className="font-display text-lg leading-tight tracking-[-0.02em] text-ivory">
                                          {pkg.name}
                                        </h4>
                                        {pkg.note && (
                                          <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-brand-lime/80 uppercase">
                                            {pkg.note}
                                          </p>
                                        )}
                                        <ul className="mt-3 grid gap-2">
                                          {pkg.items.map((item) => (
                                            <li
                                              className="flex items-start gap-2.5 text-xs leading-5 text-ivory/80"
                                              key={item}
                                            >
                                              <Check
                                                aria-hidden="true"
                                                className="mt-0.5 size-3.5 shrink-0 text-brand-lime"
                                              />
                                              {item}
                                            </li>
                                          ))}
                                          {pkg.excluded?.map((item) => (
                                            <li
                                              className="flex items-start gap-2.5 text-xs leading-5 text-ivory/50"
                                              key={item}
                                            >
                                              <X
                                                aria-hidden="true"
                                                className="mt-0.5 size-3.5 shrink-0 text-ivory/40"
                                              />
                                              {item} not included
                                            </li>
                                          ))}
                                        </ul>
                                        {pkg.footnote && (
                                          <p className="mt-3 text-[11px] leading-5 text-ivory/45">
                                            {pkg.footnote}
                                          </p>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                            {service.process && service.process.length > 0 && (
                              <div>
                                <p className="font-mono text-[10px] tracking-[0.16em] text-brand-lime/80 uppercase">
                                  {text.process}
                                </p>
                                <ol className="mt-3 grid gap-2">
                                  {service.process.map((step, stepIndex) => (
                                    <li
                                      className="flex items-start gap-2.5 text-xs leading-5 text-ivory/75"
                                      key={step}
                                    >
                                      <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full border border-brand-lime/35 bg-brand-lime/10 font-mono text-[9px] text-brand-lime tabular-nums">
                                        {stepIndex + 1}
                                      </span>
                                      {step}
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            )}

                            {service.pricing && service.pricing.length > 0 && (
                              <div>
                                <p className="font-mono text-[10px] tracking-[0.16em] text-brand-lime/80 uppercase">
                                  {text.pricing}
                                </p>
                                <ul className="mt-3 grid gap-2">
                                  {service.pricing.map((entry) => (
                                    <li
                                      className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-xl border border-ivory/12 bg-ivory/[0.03] px-3.5 py-3"
                                      key={`${entry.location}-${entry.duration}`}
                                    >
                                      <span className="min-w-0">
                                        <span className="block font-mono text-[10px] tracking-[0.12em] text-ivory/50 uppercase">
                                          {entry.location}
                                        </span>
                                        <span className="mt-0.5 block text-xs leading-5 text-ivory/85">
                                          {entry.duration}
                                          {entry.note ? ` · ${entry.note}` : ""}
                                        </span>
                                      </span>
                                      <span className="font-display text-lg leading-none tracking-[-0.02em] text-brand-lime tabular-nums">
                                        {entry.price}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {service.packageDetails &&
                              service.packageDetails.length > 0 && (
                                <div className="rounded-xl border border-brand-lime/20 bg-brand-lime/[0.055] p-3.5 sm:p-4">
                                  <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-brand-lime uppercase">
                                    <Sparkles
                                      aria-hidden="true"
                                      className="size-3.5"
                                    />
                                    {text.packages}
                                  </p>
                                  <ul className="mt-2.5 grid gap-2">
                                    {service.packageDetails.map((detail) => (
                                      <li
                                        className="flex items-start gap-2.5 text-xs leading-5 text-ivory/80"
                                        key={detail}
                                      >
                                        <Check
                                          aria-hidden="true"
                                          className="mt-0.5 size-3.5 shrink-0 text-brand-lime"
                                        />
                                        {detail}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                            {mediaItems.length > 0 && (
                              <div>
                                <div className="flex items-center justify-between gap-3">
                                  <p className="font-mono text-[10px] tracking-[0.16em] text-brand-lime/80 uppercase">
                                    {text.gallery}
                                  </p>
                                  <span className="font-mono text-[10px] text-ivory/40 tabular-nums">
                                    {mediaItems.length}
                                  </span>
                                </div>
                                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                                  {mediaItems.map((media, mediaIndex) => (
                                    <button
                                      aria-label={`View ${media.title ?? serviceCopy.title}`}
                                      className="group/media relative aspect-square w-full overflow-hidden rounded-lg border border-ivory/12 bg-card transition-colors hover:border-brand-lime/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
                                      key={media.src}
                                      onClick={(
                                        event: MouseEvent<HTMLButtonElement>
                                      ) =>
                                        openMedia(
                                          serviceCopy.title,
                                          mediaItems,
                                          mediaIndex,
                                          event.currentTarget
                                        )
                                      }
                                      tabIndex={isExpanded ? undefined : -1}
                                      type="button"
                                    >
                                      <Image
                                        alt={media.alt}
                                        className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/media:scale-105"
                                        fill
                                        sizes="(max-width: 640px) 40vw, 180px"
                                        src={media.src}
                                      />
                                      <span
                                        aria-hidden="true"
                                        className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition-opacity group-hover/media:opacity-100"
                                      />
                                      <span
                                        aria-hidden="true"
                                        className="absolute top-2 right-2 grid size-6 place-items-center rounded-full border border-ivory/25 bg-ink/70 text-ivory backdrop-blur-sm transition-colors group-hover/media:border-brand-lime group-hover/media:text-brand-lime"
                                      >
                                        <Expand size={11} />
                                      </span>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-3 pt-1">
                              <WhatsAppButton
                                className="min-h-11"
                                label={text.askWhatsapp}
                                message={`${service.whatsappMessage} ${text.whatsapp}`}
                                tabIndex={isExpanded ? undefined : -1}
                                variant="primary"
                              />
                              {service.cta &&
                                (service.cta.external ? (
                                  <a
                                    className="brand-sweep-button inline-flex min-h-11 items-center justify-center rounded-sm border border-ivory/35 px-5 font-mono text-xs tracking-[0.08em] text-ivory uppercase transition-colors hover:border-brand-lime hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
                                    href={service.cta.href}
                                    rel="noopener noreferrer"
                                    tabIndex={isExpanded ? undefined : -1}
                                    target="_blank"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="brand-sweep-button__fill"
                                    />
                                    <span className="brand-sweep-button__content inline-flex items-center gap-2">
                                      <Play
                                        aria-hidden="true"
                                        className="size-4"
                                        fill="currentColor"
                                      />
                                      {service.cta.label}
                                    </span>
                                    <span className="sr-only">
                                      (opens in a new tab)
                                    </span>
                                  </a>
                                ) : (
                                  <Link
                                    className="brand-sweep-button inline-flex min-h-11 items-center justify-center rounded-sm border border-ivory/35 px-5 font-mono text-xs tracking-[0.08em] text-ivory uppercase transition-colors hover:border-brand-lime hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
                                    href={service.cta.href}
                                    tabIndex={isExpanded ? undefined : -1}
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="brand-sweep-button__fill"
                                    />
                                    <span className="brand-sweep-button__content inline-flex items-center gap-2">
                                      <ArrowRight
                                        aria-hidden="true"
                                        className="size-4"
                                      />
                                      {service.cta.label}
                                    </span>
                                  </Link>
                                ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      <Dialog
        onOpenChange={(open) => {
          if (!open) setLightbox(null)
        }}
        open={lightbox !== null}
      >
        <DialogContent
          className="max-h-[92svh] w-[calc(100%-1.5rem)] max-w-3xl gap-0 overflow-y-auto rounded-2xl border border-ivory/15 bg-[#050807] p-0 text-ivory sm:max-w-3xl"
          finalFocus={mediaTriggerRef}
          initialFocus={closeButtonRef}
          showCloseButton={false}
        >
          <div className="flex items-center justify-between gap-4 border-b border-ivory/10 px-4 py-3 sm:px-5">
            <div className="min-w-0">
              <p className="font-mono text-[9px] tracking-[0.16em] text-brand-lime uppercase">
                {text.gallery}
              </p>
              <DialogTitle
                className="mt-1 truncate font-display text-base leading-tight text-ivory sm:text-lg"
                lang="en"
              >
                {activeMedia?.title ?? lightbox?.title ?? text.gallery}
              </DialogTitle>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {lightbox && lightbox.items.length > 1 && (
                <span className="font-mono text-[10px] text-ivory/50 tabular-nums">
                  {lightbox.index + 1} / {lightbox.items.length}
                </span>
              )}
              <DialogClose
                className="grid size-9 place-items-center rounded-full border border-ivory/15 bg-ivory/[0.04] text-ivory transition-colors hover:border-brand-lime/60 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
                render={
                  <button
                    aria-label={text.closeImage}
                    ref={closeButtonRef}
                    type="button"
                  />
                }
              >
                <X aria-hidden="true" size={15} />
              </DialogClose>
            </div>
          </div>

          {activeMedia && lightbox && (
            <>
              <DialogDescription className="sr-only">
                {activeMedia.alt}
              </DialogDescription>
              <div className="relative bg-[#080d0b] p-3 sm:p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-ivory/10 bg-ink-2">
                  <Image
                    alt={activeMedia.alt}
                    className="object-contain"
                    fill
                    sizes="(max-width: 768px) 92vw, 720px"
                    src={activeMedia.src}
                  />
                </div>
                {lightbox.items.length > 1 && (
                  <>
                    <button
                      aria-label={text.previousImage}
                      className="absolute top-1/2 left-4 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-ivory/20 bg-ink/80 text-ivory backdrop-blur-sm transition-colors hover:border-brand-lime hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime sm:left-6"
                      onClick={() => turnLightbox(-1)}
                      type="button"
                    >
                      <ArrowLeft aria-hidden="true" size={16} />
                    </button>
                    <button
                      aria-label={text.nextImage}
                      className="absolute top-1/2 right-4 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-ivory/20 bg-ink/80 text-ivory backdrop-blur-sm transition-colors hover:border-brand-lime hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime sm:right-6"
                      onClick={() => turnLightbox(1)}
                      type="button"
                    >
                      <ArrowRight aria-hidden="true" size={16} />
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

function highlightStoryBody(body: string, highlight?: string) {
  if (!highlight) return body

  const index = body.indexOf(highlight)
  if (index === -1) return body

  return (
    <>
      {body.slice(0, index)}
      <strong className="font-semibold text-brand-lime">{highlight}</strong>
      {body.slice(index + highlight.length)}
    </>
  )
}

function FilterPill({
  active,
  count,
  label,
  onClick,
}: {
  active: boolean
  count: number
  label: string
  onClick: () => void
}) {
  return (
    <button
      aria-pressed={active}
      className={cn(
        "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 font-mono text-[10px] tracking-[0.08em] uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime",
        active
          ? "border-brand-lime bg-brand-lime font-semibold text-brand-teal shadow-[0_6px_18px_rgba(182,255,130,0.22)]"
          : "border-ivory/12 bg-ivory/[0.03] text-ivory/60 hover:border-ivory/30 hover:text-ivory"
      )}
      onClick={onClick}
      type="button"
    >
      {label}
      <span
        className={cn(
          "text-[9px] tabular-nums",
          active ? "text-brand-teal/70" : "text-ivory/40"
        )}
      >
        {count}
      </span>
    </button>
  )
}

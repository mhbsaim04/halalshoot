"use client"

import Image from "next/image"
import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
} from "react"
import {
  Aperture,
  Camera,
  Clapperboard,
  Expand,
  Lightbulb,
  Megaphone,
  Mic2,
  Minus,
  Plus,
  Scissors,
  Share2,
  X,
} from "lucide-react"

import { GeometricPattern } from "@/components/creative/geometric-pattern"
import { Reveal } from "@/components/creative/reveal"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { copy } from "@/content/copy"
import type { Service, ServiceId, ServiceMedia } from "@/lib/content-types"
import { cn } from "@/lib/utils"

export interface ServiceGroup {
  id: "studios" | "production" | "post-production" | "podcast" | "growth"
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

export function ServicesList({ groups }: { groups: readonly ServiceGroup[] }) {
  const text = copy.services
  const [isDesktop, setIsDesktop] = useState(false)
  const [pinnedIds, setPinnedIds] = useState<Set<ServiceId>>(() => new Set())
  const [hoveredId, setHoveredId] = useState<ServiceId | null>(null)
  const [focusedId, setFocusedId] = useState<ServiceId | null>(null)
  const [dismissedId, setDismissedId] = useState<ServiceId | null>(null)
  const [activeMedia, setActiveMedia] = useState<ServiceMedia | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const mediaTriggerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)")
    const syncDesktop = () => setIsDesktop(mediaQuery.matches)
    syncDesktop()
    mediaQuery.addEventListener("change", syncDesktop)
    return () => mediaQuery.removeEventListener("change", syncDesktop)
  }, [])

  useEffect(() => {
    if (!activeMedia) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      event.preventDefault()
      setActiveMedia(null)
    }

    window.addEventListener("keydown", closeOnEscape, true)
    return () => window.removeEventListener("keydown", closeOnEscape, true)
  }, [activeMedia])

  function isRowExpanded(id: ServiceId): boolean {
    if (pinnedIds.has(id)) return true
    if (isDesktop && dismissedId !== id) {
      return hoveredId === id || focusedId === id
    }
    return false
  }

  function handleToggle(id: ServiceId) {
    const currentlyExpanded = isRowExpanded(id)

    setPinnedIds((prev) => {
      const next = new Set(prev)
      if (currentlyExpanded) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })

    if (currentlyExpanded) {
      setDismissedId(id)
    } else if (dismissedId === id) {
      setDismissedId(null)
    }
  }

  function handlePointerEnter(id: ServiceId, event: PointerEvent<HTMLElement>) {
    if (!isDesktop || event.pointerType !== "mouse") return
    setHoveredId(id)
    if (dismissedId === id) setDismissedId(null)
  }

  function handlePointerLeave(id: ServiceId, event: PointerEvent<HTMLElement>) {
    if (!isDesktop || event.pointerType !== "mouse") return
    setHoveredId((current) => (current === id ? null : current))
    setDismissedId((current) => (current === id ? null : current))
  }

  function handleFocus(id: ServiceId) {
    if (!isDesktop) return
    setFocusedId(id)
  }

  function handleBlur(id: ServiceId, event: FocusEvent<HTMLElement>) {
    if (event.currentTarget.contains(event.relatedTarget)) return
    setFocusedId((current) => (current === id ? null : current))
    setDismissedId((current) => (current === id ? null : current))
  }

  function openMedia(
    id: ServiceId,
    media: ServiceMedia,
    trigger: HTMLButtonElement
  ) {
    mediaTriggerRef.current = trigger
    setPinnedIds((prev) => {
      const next = new Set(prev)
      next.add(id)
      return next
    })
    setActiveMedia(media)
  }

  return (
    <>
      <div className="space-y-12 lg:space-y-14">
        {groups.map((group) => (
          <Reveal key={group.id}>
            <section
              aria-labelledby={`group-${group.id}`}
              className="space-y-4 lg:space-y-0"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/15 pb-3">
                <h2
                  className="font-mono text-xs tracking-[0.2em] text-brand-lime uppercase"
                  id={`group-${group.id}`}
                >
                  {group.label}
                </h2>
                {group.badge && (
                  <Badge
                    className="rounded-full border-brand-lime/40 bg-brand-teal/70 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-brand-lime uppercase"
                    variant="outline"
                  >
                    {group.badge}
                  </Badge>
                )}
              </div>

              <div className="grid gap-3 lg:block lg:divide-y lg:divide-ivory/12 lg:border-b lg:border-ivory/12">
                {group.items.map(({ service }) => {
                  const Icon = serviceIcons[service.icon]
                  const serviceCopy = text.items[service.id]
                  const isExpanded = isRowExpanded(service.id)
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
                  const hasExtraLists =
                    (service.details && service.details.length > 0) ||
                    (service.process && service.process.length > 0) ||
                    (service.packageDetails &&
                      service.packageDetails.length > 0)

                  return (
                    <article
                      className={cn(
                        "service-disclosure group relative overflow-hidden rounded-cine-card border border-ivory/15 bg-card/55 transition-colors lg:rounded-none lg:border-0 lg:bg-transparent",
                        isExpanded &&
                          "border-brand-lime/45 bg-card/85 lg:bg-ink-2/70"
                      )}
                      data-expanded={isExpanded ? "true" : "false"}
                      key={service.id}
                      onBlur={(event) => handleBlur(service.id, event)}
                      onFocus={() => handleFocus(service.id)}
                      onPointerEnter={(event) =>
                        handlePointerEnter(service.id, event)
                      }
                      onPointerLeave={(event) =>
                        handlePointerLeave(service.id, event)
                      }
                    >
                      {isExpanded && (
                        <GeometricPattern className="pointer-events-none absolute inset-0 size-full text-brand-lime/[0.06]" />
                      )}

                      <h3 className="relative z-10">
                        <button
                          aria-controls={panelId}
                          aria-expanded={isExpanded}
                          className="service-disclosure__trigger flex w-full items-center justify-between gap-4 px-4 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand-lime sm:px-5 lg:px-3 lg:py-6"
                          id={buttonId}
                          onClick={() => handleToggle(service.id)}
                          type="button"
                        >
                          <span className="min-w-0">
                            <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                              <span className="font-display text-2xl leading-[1.05] tracking-[-0.02em] text-ivory transition-colors group-hover:text-brand-lime sm:text-3xl lg:text-[2.35rem]">
                                {serviceCopy.title}
                              </span>
                              {service.price && (
                                <span className="rounded-sm border border-brand-lime/35 bg-brand-teal/60 px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-brand-lime">
                                  {service.price}
                                </span>
                              )}
                            </span>
                          </span>

                          <span className="flex shrink-0 items-center gap-3">
                            <Icon
                              aria-hidden="true"
                              className="hidden text-ivory/45 transition-colors group-hover:text-brand-lime sm:block"
                              size={18}
                              strokeWidth={1.5}
                            />
                            <span
                              aria-hidden="true"
                              className={cn(
                                "grid size-8 place-items-center rounded-sm border transition-colors",
                                isExpanded
                                  ? "border-brand-lime bg-brand-lime text-brand-teal"
                                  : "border-ivory/20 text-ivory/70 group-hover:border-brand-lime/60 group-hover:text-brand-lime"
                              )}
                            >
                              {isExpanded ? (
                                <Minus size={14} />
                              ) : (
                                <Plus size={14} />
                              )}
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
                          <div className="grid gap-5 px-4 pt-1 pb-6 sm:px-5 lg:px-3 lg:pb-7">
                            <p className="max-w-2xl text-sm leading-6 text-ivory/80">
                              {serviceCopy.description}
                            </p>

                            {hasExtraLists && (
                              <div className="grid gap-3">
                                {service.details &&
                                  service.details.length > 0 && (
                                    <ul className="grid gap-2 pl-4 text-xs leading-5 text-ivory/70 marker:text-brand-lime sm:grid-cols-2">
                                      {service.details.map((detail) => (
                                        <li className="list-disc" key={detail}>
                                          {detail}
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                {service.process &&
                                  service.process.length > 0 && (
                                    <ol className="grid list-decimal gap-2 pl-4 text-xs leading-5 text-ivory/70 marker:text-brand-lime">
                                      {service.process.map((step) => (
                                        <li key={step}>{step}</li>
                                      ))}
                                    </ol>
                                  )}
                                {service.packageDetails &&
                                  service.packageDetails.length > 0 && (
                                    <ul className="grid gap-2 pl-4 text-xs leading-5 text-ivory/70 marker:text-brand-lime sm:grid-cols-2">
                                      {service.packageDetails.map((detail) => (
                                        <li className="list-disc" key={detail}>
                                          {detail}
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                              </div>
                            )}

                            {mediaItems.length > 0 && (
                              <div
                                className={cn(
                                  "grid gap-3",
                                  mediaItems.length === 1
                                    ? "max-w-sm grid-cols-1"
                                    : mediaItems.length === 2
                                      ? "max-w-2xl grid-cols-1 sm:grid-cols-2"
                                      : "max-w-3xl grid-cols-2 sm:grid-cols-3"
                                )}
                              >
                                {mediaItems.map((media) => (
                                  <button
                                    aria-label={`View ${media.title ?? serviceCopy.title}`}
                                    className="group/media relative aspect-square w-full overflow-hidden rounded-cine border border-ivory/15 bg-card text-left transition-colors hover:border-brand-lime/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
                                    key={media.src}
                                    onClick={(event) =>
                                      openMedia(
                                        service.id,
                                        media,
                                        event.currentTarget
                                      )
                                    }
                                    tabIndex={isExpanded ? undefined : -1}
                                    type="button"
                                  >
                                    <Image
                                      alt={media.alt}
                                      className="object-cover transition-transform duration-300 group-hover/media:scale-[1.03]"
                                      fill
                                      sizes="(max-width: 640px) 50vw, 260px"
                                      src={media.src}
                                    />
                                    <span
                                      aria-hidden="true"
                                      className="absolute right-2 bottom-2 grid size-7 place-items-center rounded-sm border border-ivory/25 bg-ink/80 text-ivory opacity-80 backdrop-blur-sm transition-colors group-hover/media:border-brand-lime group-hover/media:text-brand-lime"
                                    >
                                      <Expand size={12} />
                                    </span>
                                  </button>
                                ))}
                              </div>
                            )}

                            <div className="pt-1">
                              <WhatsAppButton
                                className="min-h-11"
                                label={text.askWhatsapp}
                                message={`${service.whatsappMessage} ${text.whatsapp}`}
                                tabIndex={isExpanded ? undefined : -1}
                                variant="primary"
                              />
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
          if (!open) setActiveMedia(null)
        }}
        open={activeMedia !== null}
      >
        <DialogContent
          className="w-[calc(100%-1rem)] max-w-2xl border border-ivory/15 bg-[#050807] p-3 text-ivory sm:p-5"
          finalFocus={mediaTriggerRef}
          initialFocus={closeButtonRef}
          showCloseButton={false}
        >
          <DialogClose
            className="absolute top-3 right-3 z-10 grid size-8 place-items-center rounded-sm bg-background/80 text-ivory hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
            render={
              <button
                aria-label="Close image"
                ref={closeButtonRef}
                type="button"
              />
            }
          >
            <X aria-hidden="true" size={16} />
          </DialogClose>
          {activeMedia && (
            <>
              <DialogTitle
                className="pr-10 font-display text-lg leading-6 text-ivory sm:text-xl"
                lang="en"
              >
                {activeMedia.title ?? "Service details"}
              </DialogTitle>
              <DialogDescription className="sr-only">
                {activeMedia.alt}
              </DialogDescription>
              <div className="relative aspect-square w-full overflow-hidden rounded-cine border border-ivory/10 bg-ink-2">
                <Image
                  alt={activeMedia.alt}
                  className="object-contain"
                  fill
                  sizes="(max-width: 640px) 95vw, 640px"
                  src={activeMedia.src}
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

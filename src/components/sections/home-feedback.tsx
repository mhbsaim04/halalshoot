"use client"

import Image from "next/image"
import { useState } from "react"
import { ArrowUpRight, Play, X } from "lucide-react"

import { Reveal } from "@/components/creative/reveal"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { copy } from "@/content/copy"
import { feedbackVideos } from "@/content/feedback-videos"
import { socialLinks } from "@/content/social"
import type { FeedbackVideo } from "@/lib/content-types"

function getLang(text: string): "bn" | "en" {
  return /[\u0980-\u09FF]/.test(text) ? "bn" : "en"
}

/**
 * Homepage-only feedback videos from customers and clients.
 * Playing a card opens the same embedded player used on the portfolio page.
 */
export function HomeFeedback() {
  const text = copy.home
  const portfolioText = copy.portfolio
  const youtube = socialLinks.find((social) => social.id === "youtube")
  const [selected, setSelected] = useState<FeedbackVideo | null>(null)
  const [embedFailed, setEmbedFailed] = useState(false)

  const titleWords = text.feedbackTitle.split(" ")
  const titleHead = titleWords.slice(0, -1).join(" ")
  const titleTail = titleWords.at(-1) ?? ""

  function openVideo(video: FeedbackVideo) {
    setEmbedFailed(false)
    setSelected(video)
  }

  return (
    <section
      aria-labelledby="home-feedback-title"
      className="relative overflow-hidden border-b border-ivory/10 bg-[#080d0b] px-6 py-20 sm:px-10 sm:py-24 lg:px-16"
      id="home-feedback"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 size-[26rem] rounded-full bg-brand-lime/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-[1320px] gap-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div className="max-w-2xl">
              <p className="mb-4 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] text-brand-lime uppercase">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-brand-lime/70"
                />
                {text.feedbackEyebrow}
              </p>
              <h2
                className="font-display text-4xl leading-[1.02] tracking-[-0.03em] text-ivory sm:text-5xl"
                id="home-feedback-title"
              >
                {titleHead}{" "}
                <span className="text-brand-lime italic">{titleTail}</span>
              </h2>
              <p className="mt-3.5 max-w-xl text-sm leading-6 text-ivory/60">
                {text.feedbackDescription}
              </p>
            </div>
            {youtube && (
              <a
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/20 px-5 font-mono text-[11px] tracking-[0.1em] text-ivory/85 uppercase transition-colors hover:border-brand-lime hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
                href={youtube.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {portfolioText.youtubeChannel}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
          </div>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {feedbackVideos.map((video) => (
            <li key={video.id}>
              <Reveal className="h-full">
                <button
                  aria-label={`${portfolioText.openVideo}: ${video.title}`}
                  className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-ivory/10 bg-[#0b1210] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
                  onClick={() => openVideo(video)}
                  type="button"
                >
                  <Image
                    alt=""
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.045]"
                    fill
                    sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) calc((100vw - 6rem) / 2), (max-width: 1439px) calc((100vw - 10rem) / 4), 310px"
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-ivory uppercase backdrop-blur-md">
                    <span
                      aria-hidden="true"
                      className="size-1 rounded-full bg-brand-lime"
                    />
                    {text.feedbackEyebrow}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-brand-lime text-brand-teal shadow-[0_0_24px_-6px_rgba(182,255,130,0.8)] transition-transform duration-300 group-hover:scale-110"
                  >
                    <Play className="size-4 fill-current" />
                  </span>
                  <span
                    className="absolute right-12 bottom-3 left-4 line-clamp-2 font-display text-base leading-snug tracking-[-0.01em] text-ivory transition-colors group-hover:text-brand-lime"
                    lang={getLang(video.title)}
                  >
                    {video.title}
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Dialog
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
        open={selected !== null}
      >
        <DialogContent
          className="max-h-[94svh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-3xl border border-ivory/15 bg-[#050807] p-4 text-ivory shadow-[0_32px_90px_rgba(0,0,0,0.65)] sm:max-w-3xl sm:p-6"
          showCloseButton={false}
        >
          <DialogClose
            className="absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full border border-ivory/20 bg-black/60 text-ivory backdrop-blur-md transition hover:border-brand-lime/60 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
            render={<button aria-label="Close video" type="button" />}
          >
            <X aria-hidden="true" size={16} />
          </DialogClose>
          {selected && (
            <div className="flex flex-col gap-4">
              <DialogTitle
                className="pr-12 font-display text-lg leading-6 text-ivory sm:text-2xl"
                lang={getLang(selected.title)}
              >
                {selected.title}
              </DialogTitle>
              <DialogDescription className="sr-only">
                {portfolioText.player} {selected.title}
              </DialogDescription>
              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
                <iframe
                  allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  className="size-full border-0"
                  key={selected.id}
                  loading="eager"
                  onError={() => setEmbedFailed(true)}
                  referrerPolicy="strict-origin-when-cross-origin"
                  src={`https://www.youtube-nocookie.com/embed/${selected.id}?rel=0&autoplay=1`}
                  title={`${selected.title} video`}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 pt-4">
                <p
                  className="text-xs text-ivory/60"
                  role={embedFailed ? "alert" : undefined}
                >
                  {embedFailed
                    ? portfolioText.embedUnavailable
                    : portfolioText.embedFallback}
                </p>
                <a
                  className="font-mono text-[10px] tracking-[0.1em] text-brand-lime uppercase underline decoration-brand-lime/40 underline-offset-4 hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
                  href={selected.link}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {portfolioText.watchOnYouTube}
                </a>
              </div>
              <p
                className="border-t border-ivory/10 pt-4 text-xs leading-5 whitespace-pre-line text-ivory/70"
                lang={getLang(selected.description)}
              >
                {selected.description}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}

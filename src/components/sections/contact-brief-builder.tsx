"use client"

import { useMemo, useState } from "react"

import { ApertureMark } from "@/components/brand/aperture-mark"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { copy } from "@/content/copy"
import { services } from "@/content/services"
import { siteConfig } from "@/content/site"
import type { ServiceId } from "@/lib/content-types"

const MAX_NAME_LENGTH = 80
const MAX_NOTE_LENGTH = 280

export function ContactBriefBuilder() {
  const text = copy.contact.brief
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>([])
  const [projectType, setProjectType] = useState("")
  const [name, setName] = useState("")
  const [note, setNote] = useState("")

  const message = useMemo(() => {
    const cleanName = name.trim()
    const cleanNote = note.trim()
    const selectedServiceNames = services
      .filter((service) => selectedServices.includes(service.id))
      .map((service) => copy.services.items[service.id].title)

    if (
      selectedServiceNames.length === 0 &&
      !projectType &&
      !cleanName &&
      !cleanNote
    ) {
      return copy.whatsapp.generic
    }

    return [
      copy.whatsapp.generic,
      selectedServiceNames.length > 0
        ? `Services: ${selectedServiceNames.join(", ")}`
        : "",
      projectType ? `Project type: ${projectType}` : "",
      cleanName ? `Name: ${cleanName}` : "",
      cleanNote ? `Note: ${cleanNote}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  }, [name, note, projectType, selectedServices])

  const hasBriefDetails = message !== copy.whatsapp.generic

  function toggleService(serviceId: ServiceId) {
    setSelectedServices((current) =>
      current.includes(serviceId)
        ? current.filter((id) => id !== serviceId)
        : [...current, serviceId]
    )
  }

  return (
    <div className="relative isolate overflow-hidden border border-ivory/15 bg-[#050807] p-5 sm:p-8 lg:p-10">
      <ApertureMark className="pointer-events-none absolute top-0 right-0 z-0 size-80 translate-x-1/3 -translate-y-1/3 text-brand-lime opacity-[0.12]" />
      <div className="relative z-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div>
          <p className="font-mono text-[9px] tracking-[0.16em] text-brand-lime uppercase">
            {siteConfig.tagline}
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-0.04em] text-ivory sm:text-4xl">
            {text.title}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-ivory/60">
            {text.description}
          </p>
          <p
            aria-live="polite"
            className="mt-6 border-l border-brand-lime/50 pl-3 font-mono text-[10px] leading-5 text-ivory/60"
          >
            {hasBriefDetails ? text.readyState : text.emptyState}
          </p>
        </div>

        <div className="grid content-start gap-5">
          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-3 font-mono text-[10px] tracking-[0.12em] text-ivory/75 uppercase">
              {text.servicesLegend}
            </legend>
            <div className="flex flex-wrap gap-2">
              {services.map((service) => {
                const isSelected = selectedServices.includes(service.id)

                return (
                  <label
                    className={`inline-flex min-h-10 cursor-pointer items-center gap-2 border px-3 py-2 text-xs transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-lime ${
                      isSelected
                        ? "border-brand-lime/70 bg-brand-lime/10 text-brand-lime"
                        : "border-ivory/20 text-ivory/70 hover:border-brand-lime/50 hover:text-ivory"
                    }`}
                    key={service.id}
                  >
                    <input
                      checked={isSelected}
                      className="size-3.5 accent-brand-lime"
                      onChange={() => toggleService(service.id)}
                      type="checkbox"
                    />
                    {copy.services.items[service.id].title}
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 font-mono text-[10px] tracking-[0.1em] text-ivory/75 uppercase">
              {text.projectTypeLabel}
              <select
                className="min-h-11 border border-ivory/20 bg-ink px-3 font-sans text-sm tracking-normal text-ivory normal-case focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
                onChange={(event) => setProjectType(event.currentTarget.value)}
                value={projectType}
              >
                <option value="">{text.projectTypePlaceholder}</option>
                {text.projectTypes.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 font-mono text-[10px] tracking-[0.1em] text-ivory/75 uppercase">
              {text.nameLabel}
              <input
                autoComplete="name"
                className="min-h-11 border border-ivory/20 bg-ink px-3 font-sans text-sm tracking-normal text-ivory normal-case placeholder:text-ivory/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
                maxLength={MAX_NAME_LENGTH}
                onChange={(event) => setName(event.currentTarget.value)}
                placeholder={text.namePlaceholder}
                type="text"
                value={name}
              />
            </label>
          </div>

          <label className="grid gap-2 font-mono text-[10px] tracking-[0.1em] text-ivory/75 uppercase">
            {text.noteLabel}
            <textarea
              className="min-h-20 resize-y border border-ivory/20 bg-ink px-3 py-2 font-sans text-sm leading-6 tracking-normal text-ivory normal-case placeholder:text-ivory/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
              maxLength={MAX_NOTE_LENGTH}
              onChange={(event) => setNote(event.currentTarget.value)}
              placeholder={text.notePlaceholder}
              value={note}
            />
            <span className="text-right text-[9px] tracking-normal text-ivory/40 normal-case">
              {note.length}/{MAX_NOTE_LENGTH} {text.characterCount}
            </span>
          </label>

          <WhatsAppButton
            className="w-full sm:w-fit"
            label={text.submit}
            message={message}
          />
        </div>
      </div>
    </div>
  )
}

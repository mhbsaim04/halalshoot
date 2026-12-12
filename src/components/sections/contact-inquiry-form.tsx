"use client"

import { useMemo, useRef, useState, type FormEvent } from "react"
import { ArrowRight, Check, Mail } from "lucide-react"

import { BrandMark } from "@/components/brand/brand-mark"
import { copy } from "@/content/copy"
import { siteConfig } from "@/content/site"
import { buildWhatsAppUrl } from "@/lib/integrations"
import { cn } from "@/lib/utils"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface FormErrors {
  name?: string
  email?: string
  details?: string
}

function fieldClass(hasError: boolean): string {
  return cn(
    "mt-2 min-h-12 w-full rounded-xl border bg-ivory/[0.03] px-4 text-sm text-ivory transition-colors placeholder:text-ivory/30 focus-visible:ring-2 focus-visible:ring-brand-lime/25 focus-visible:outline-none",
    hasError
      ? "border-red-400/60 focus-visible:border-red-400"
      : "border-ivory/12 hover:border-ivory/20 focus-visible:border-brand-lime/60"
  )
}

/**
 * Project inquiry form. The brief stays in the browser and is delivered through
 * WhatsApp, mirroring the rest of the site's contact flow.
 */
export function ContactInquiryForm() {
  const text = copy.contact.inquiry
  const [needs, setNeeds] = useState<string[]>([])
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [budget, setBudget] = useState("")
  const [details, setDetails] = useState("")
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const detailsRef = useRef<HTMLTextAreaElement>(null)

  const message = useMemo(
    () =>
      [
        copy.whatsapp.generic,
        needs.length > 0 ? `Need: ${needs.join(", ")}` : "",
        name.trim() ? `Name: ${name.trim()}` : "",
        email.trim() ? `Email: ${email.trim()}` : "",
        phone.trim() ? `WhatsApp: ${phone.trim()}` : "",
        budget ? `Budget: ${budget}` : "",
        details.trim() ? `Project details: ${details.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    [budget, details, email, name, needs, phone]
  )

  const whatsappUrl = buildWhatsAppUrl(message)

  function toggleNeed(need: string) {
    setNeeds((current) =>
      current.includes(need)
        ? current.filter((entry) => entry !== need)
        : [...current, need]
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: FormErrors = {}
    if (!name.trim()) nextErrors.name = text.nameError
    if (!email.trim()) {
      nextErrors.email = text.emailError
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = text.emailInvalid
    }
    if (!details.trim()) nextErrors.details = text.detailsError

    setErrors(nextErrors)

    if (nextErrors.name) {
      nameRef.current?.focus()
      return
    }
    if (nextErrors.email) {
      emailRef.current?.focus()
      return
    }
    if (nextErrors.details) {
      detailsRef.current?.focus()
      return
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
    setSubmitted(true)
  }

  const hasErrors = Boolean(errors.name || errors.email || errors.details)

  return (
    <div className="relative overflow-hidden rounded-3xl border border-ivory/12 bg-[radial-gradient(ellipse_at_15%_0%,#10201a_0%,#0a110e_52%,#070c0a_100%)] shadow-[0_40px_100px_-60px_rgba(0,0,0,0.95)]">
      <BrandMark
        className="pointer-events-none absolute -top-20 -right-16 size-72 opacity-20 select-none"
        variant="clapperboard"
      />

      <div className="relative p-5 sm:p-8">
        <p className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] text-brand-lime uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-brand-lime/70" />
          {text.eyebrow}
        </p>
        <h2
          className="mt-4 font-display text-3xl leading-[1.05] tracking-[-0.03em] text-ivory sm:text-4xl"
          id="contact-form-title"
        >
          {text.title}
        </h2>
        <p className="mt-2.5 font-mono text-[10px] tracking-[0.06em] text-ivory/40 uppercase">
          {text.description}
        </p>

        <form
          aria-labelledby="contact-form-title"
          className="mt-7 grid gap-5"
          noValidate
          onSubmit={handleSubmit}
        >
          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-2.5 font-mono text-[10px] tracking-[0.12em] text-ivory/60 uppercase">
              {text.needsLabel}
            </legend>
            <div className="flex flex-wrap gap-2">
              {text.needs.map((need) => {
                const active = needs.includes(need)

                return (
                  <button
                    aria-pressed={active}
                    className={cn(
                      "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime",
                      active
                        ? "border-brand-lime bg-brand-lime text-brand-teal"
                        : "border-ivory/15 bg-ivory/[0.04] text-ivory/70 hover:border-brand-lime/50 hover:text-ivory"
                    )}
                    key={need}
                    onClick={() => toggleNeed(need)}
                    type="button"
                  >
                    {active && (
                      <Check aria-hidden="true" className="size-3.5" />
                    )}
                    {need}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                className="block font-mono text-[10px] tracking-[0.12em] text-ivory/60 uppercase"
                htmlFor="contact-inquiry-name"
              >
                {text.nameLabel} <span className="text-brand-lime">*</span>
              </label>
              <input
                aria-describedby={
                  errors.name ? "contact-inquiry-name-error" : undefined
                }
                aria-invalid={Boolean(errors.name)}
                autoComplete="name"
                className={fieldClass(Boolean(errors.name))}
                id="contact-inquiry-name"
                maxLength={80}
                onChange={(event) => {
                  setName(event.currentTarget.value)
                  setSubmitted(false)
                }}
                placeholder={text.namePlaceholder}
                ref={nameRef}
                required
                type="text"
                value={name}
              />
              {errors.name && (
                <p
                  className="mt-1.5 text-[11px] text-red-300"
                  id="contact-inquiry-name-error"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                className="block font-mono text-[10px] tracking-[0.12em] text-ivory/60 uppercase"
                htmlFor="contact-inquiry-email"
              >
                {text.emailLabel} <span className="text-brand-lime">*</span>
              </label>
              <input
                aria-describedby={
                  errors.email ? "contact-inquiry-email-error" : undefined
                }
                aria-invalid={Boolean(errors.email)}
                autoComplete="email"
                className={fieldClass(Boolean(errors.email))}
                id="contact-inquiry-email"
                maxLength={120}
                onChange={(event) => {
                  setEmail(event.currentTarget.value)
                  setSubmitted(false)
                }}
                placeholder={text.emailPlaceholder}
                ref={emailRef}
                required
                type="email"
                value={email}
              />
              {errors.email && (
                <p
                  className="mt-1.5 text-[11px] text-red-300"
                  id="contact-inquiry-email-error"
                >
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              className="block font-mono text-[10px] tracking-[0.12em] text-ivory/60 uppercase"
              htmlFor="contact-inquiry-whatsapp"
            >
              {text.whatsappLabel}
            </label>
            <input
              autoComplete="tel"
              className={fieldClass(false)}
              id="contact-inquiry-whatsapp"
              maxLength={24}
              onChange={(event) => setPhone(event.currentTarget.value)}
              placeholder={text.whatsappPlaceholder}
              type="tel"
              value={phone}
            />
          </div>

          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-2.5 font-mono text-[10px] tracking-[0.12em] text-ivory/60 uppercase">
              {text.budgetLabel}
            </legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-0 sm:divide-x sm:divide-ivory/10 sm:overflow-hidden sm:rounded-xl sm:border sm:border-ivory/12">
              {text.budgetOptions.map((option) => {
                const active = budget === option

                return (
                  <button
                    aria-pressed={active}
                    className={cn(
                      "min-h-11 rounded-lg border px-2 text-[11px] transition-colors last:col-span-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime sm:rounded-none sm:border-0 sm:last:col-span-1",
                      active
                        ? "border-brand-lime/60 bg-brand-lime/15 text-brand-lime"
                        : "border-ivory/12 bg-ivory/[0.03] text-ivory/65 hover:border-ivory/25 hover:text-ivory"
                    )}
                    key={option}
                    onClick={() => setBudget(active ? "" : option)}
                    type="button"
                  >
                    {option}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div>
            <label
              className="block font-mono text-[10px] tracking-[0.12em] text-ivory/60 uppercase"
              htmlFor="contact-inquiry-details"
            >
              {text.detailsLabel} <span className="text-brand-lime">*</span>
            </label>
            <textarea
              aria-describedby={
                errors.details ? "contact-inquiry-details-error" : undefined
              }
              aria-invalid={Boolean(errors.details)}
              className={cn(
                fieldClass(Boolean(errors.details)),
                "min-h-28 py-3"
              )}
              id="contact-inquiry-details"
              maxLength={600}
              onChange={(event) => {
                setDetails(event.currentTarget.value)
                setSubmitted(false)
              }}
              placeholder={text.detailsPlaceholder}
              ref={detailsRef}
              required
              rows={4}
              value={details}
            />
            {errors.details && (
              <p
                className="mt-1.5 text-[11px] text-red-300"
                id="contact-inquiry-details-error"
              >
                {errors.details}
              </p>
            )}
          </div>

          <button
            className="group inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl bg-brand-lime px-6 font-mono text-xs tracking-[0.14em] text-brand-teal uppercase transition-colors hover:bg-[#c4ff9a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
            type="submit"
          >
            {text.submit}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>

          <div aria-live="polite">
            {submitted && !hasErrors && (
              <p className="rounded-xl border border-brand-lime/30 bg-brand-lime/10 px-4 py-3 text-xs leading-5 text-brand-lime">
                <span className="block font-semibold">{text.successTitle}</span>
                <span className="mt-0.5 block">
                  {text.successBody}{" "}
                  <a
                    className="font-semibold underline underline-offset-2"
                    href={whatsappUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {text.successLink}
                  </a>
                </span>
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-ivory/10 pt-4">
            <p className="max-w-xs text-[11px] leading-5 text-ivory/40">
              {text.saveNote}
            </p>
            <a
              className="inline-flex items-center gap-1.5 text-[11px] text-ivory/55 transition-colors hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
              href={`mailto:${siteConfig.email}`}
              lang="en"
            >
              <Mail aria-hidden="true" className="size-3.5" />
              {siteConfig.email}
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}

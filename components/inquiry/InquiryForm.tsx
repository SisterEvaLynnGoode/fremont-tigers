'use client'

import { useState, useId } from 'react'
import { inquiry } from '@/content/copy'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

const relationships = [
  'Parent / guardian',
  'Prospective student',
  'Current student',
  'Alumni',
  'Community partner',
  'Educator',
  'Other',
]

const languages = [
  'English',
  'Spanish',
  'Arabic',
  'Mam',
  'Vietnamese',
  'Cantonese',
  'Other',
]

const inputClass = `
  w-full bg-card-dark border border-white/10
  font-body text-sm text-white
  px-4 py-3 rounded-sm
  placeholder:text-white/25
  focus:outline-none focus:border-gold/60
  transition-colors
`

const labelClass = 'block font-mono text-xs tracking-widest uppercase text-white/50 mb-1.5'

export function InquiryForm() {
  const [state, setState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const formId = useId()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)

    const newErrors: Record<string, string> = {}
    if (!data.get('name')) newErrors.name = 'Name is required.'
    if (!data.get('email')) newErrors.email = 'Email is required.'
    if (!data.get('message')) newErrors.message = 'Please tell us something.'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    setState('submitting')

    try {
      const res = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
      })
      if (res.ok) {
        setState('success')
      } else {
        setState('error')
      }
    } catch {
      setState('error')
    }
  }

  return (
    <section
      id="inquiry"
      className="bg-ink text-white py-24 md:py-36 lg:py-44"
      aria-label="Contact inquiry form"
    >
      <div className="max-w-xl mx-auto px-6">
        {/* Header */}
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-gold/70 mb-4 text-center">
          {inquiry.eyebrow}
        </p>
        <h2 className="font-display font-medium text-[2rem] md:text-[3rem] leading-tight text-white text-center mb-4">
          {inquiry.headline}
        </h2>
        <p className="font-body text-sm md:text-base text-white/60 text-center leading-relaxed mb-12">
          {inquiry.body}
        </p>

        {state === 'success' ? (
          <div
            role="status"
            className="bg-forest/30 border border-forest text-white font-body text-base text-center p-8 rounded-sm"
          >
            {inquiry.successMessage}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Inquiry form"
          >
            {/* Name */}
            <div className="mb-5">
              <label htmlFor={`${formId}-name`} className={labelClass}>
                Your name <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${formId}-name`}
                name="name"
                type="text"
                required
                autoComplete="name"
                className={inputClass}
                aria-describedby={errors.name ? `${formId}-name-err` : undefined}
                aria-invalid={!!errors.name}
              />
              {errors.name && (
                <p id={`${formId}-name-err`} role="alert" className="font-mono text-xs text-red-400 mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Relationship */}
            <div className="mb-5">
              <label htmlFor={`${formId}-relationship`} className={labelClass}>
                Your relationship to Fremont
              </label>
              <select
                id={`${formId}-relationship`}
                name="relationship"
                className={inputClass}
              >
                <option value="">Select one…</option>
                {relationships.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            {/* Email */}
            <div className="mb-5">
              <label htmlFor={`${formId}-email`} className={labelClass}>
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${formId}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                className={inputClass}
                aria-describedby={errors.email ? `${formId}-email-err` : undefined}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p id={`${formId}-email-err`} role="alert" className="font-mono text-xs text-red-400 mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="mb-5">
              <label htmlFor={`${formId}-phone`} className={labelClass}>
                Phone <span className="text-white/25 normal-case tracking-normal font-body">(optional)</span>
              </label>
              <input
                id={`${formId}-phone`}
                name="phone"
                type="tel"
                autoComplete="tel"
                className={inputClass}
              />
            </div>

            {/* Message */}
            <div className="mb-5">
              <label htmlFor={`${formId}-message`} className={labelClass}>
                What you&rsquo;d like us to know <span aria-hidden="true">*</span>
              </label>
              <textarea
                id={`${formId}-message`}
                name="message"
                required
                rows={5}
                className={`${inputClass} resize-none`}
                aria-describedby={errors.message ? `${formId}-message-err` : undefined}
                aria-invalid={!!errors.message}
              />
              {errors.message && (
                <p id={`${formId}-message-err`} role="alert" className="font-mono text-xs text-red-400 mt-1">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Language */}
            <div className="mb-8">
              <label htmlFor={`${formId}-language`} className={labelClass}>
                Preferred language
              </label>
              <select
                id={`${formId}-language`}
                name="language"
                className={inputClass}
              >
                <option value="">Select one…</option>
                {languages.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>

            {state === 'error' && (
              <p role="alert" className="font-mono text-xs text-red-400 mb-4">
                Something went wrong. Please try again or call (510) 879-2302.
              </p>
            )}

            <button
              type="submit"
              disabled={state === 'submitting'}
              className="
                w-full bg-gold text-ink
                font-mono text-xs tracking-widest uppercase
                py-4
                hover:bg-yellow-300 transition-colors
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              {state === 'submitting' ? 'Sending…' : `${inquiry.submitLabel} →`}
            </button>

            <p className="font-mono text-[11px] text-white/25 text-center mt-4 leading-relaxed">
              {inquiry.privacy}
            </p>
          </form>
        )}
      </div>
    </section>
  )
}

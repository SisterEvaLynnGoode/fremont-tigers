'use client'

import { useState } from 'react'
import { faqs } from '@/content/faqs'

function FAQItem({ question, answer, needs, isOpen, onToggle }: {
  question: string
  answer: string
  needs?: string
  isOpen: boolean
  onToggle: () => void
}) {
  const id = question.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)

  return (
    <div className="border-b border-ink/10">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${id}`}
        id={`faq-btn-${id}`}
        onClick={onToggle}
        className="
          w-full flex items-center justify-between gap-4
          py-6 text-left
          font-body text-base md:text-lg font-medium text-ink
          hover:text-forest transition-colors
        "
      >
        <span>{question}</span>
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          className={`w-5 h-5 flex-shrink-0 text-forest transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        id={`faq-answer-${id}`}
        role="region"
        aria-labelledby={`faq-btn-${id}`}
        hidden={!isOpen}
      >
        <p className="font-body text-sm md:text-base text-ink/70 leading-relaxed pb-6 max-w-2xl">
          {answer}
        </p>
        {needs && process.env.NODE_ENV === 'development' && (
          <p className="font-mono text-xs text-amber-700 bg-amber-50 p-2 rounded mb-6">
            {needs}
          </p>
        )}
      </div>
    </div>
  )
}

export function FamiliesFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="families"
      className="bg-cream text-ink py-24 md:py-36 lg:py-44"
      aria-label="Frequently asked questions for families"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20">
          {/* Left */}
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-forest/50 mb-4">
              For families
            </p>
            <h2 className="font-display font-medium text-[2.5rem] md:text-[3.5rem] leading-tight text-ink mb-6">
              For families.
            </h2>
            <p className="font-body text-base text-ink/60 leading-relaxed mb-8">
              Choosing a high school is one of the biggest decisions a family makes. We know that. Fremont&rsquo;s team is here to answer your questions honestly — before you enroll, not after.
            </p>
            <a
              href="tel:5108792302"
              className="font-mono text-sm tracking-widest text-forest hover:underline"
            >
              (510) 879-2302
            </a>
          </div>

          {/* FAQ accordion */}
          <div role="list" aria-label="Frequently asked questions">
            {faqs.map((faq, i) => (
              <div key={i} role="listitem">
                <FAQItem
                  question={faq.question}
                  answer={faq.answer}
                  needs={faq.needs}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

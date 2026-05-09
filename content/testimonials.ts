// Testimonial placeholder copy.
// All quotes below are EXAMPLE COPY — replace each with a real quote
// and a signed media/quote release before publishing.
// Source for program/context details: 2024 WASC self-study.

export interface Testimonial {
  quote: string
  name: string
  role: string
  isPlaceholder: true
  needs: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "I came to Fremont not knowing what I wanted to do with my life. By junior year I had a design portfolio and an internship. The Architecture Academy didn't just teach me to draft buildings — it taught me I could build something real.",
    name: 'Placeholder name',
    role: 'Class of 2024 · Architecture Academy',
    isPlaceholder: true,
    needs:
      '{{ NEEDS: replace with real student quote + signed media/quote release (Architecture Academy student preferred) }}',
  },
  {
    quote:
      'Cuando llegamos, nadie hablaba español en la oficina. Pero en Fremont sí. El programa NEST le dio a mi hijo un lugar donde podía aprender sin sentirse perdido. Ahora está en camino a graduarse.',
    name: 'Placeholder name',
    role: 'Parent of a NEST student · Class of 2026',
    isPlaceholder: true,
    needs:
      '{{ NEEDS: replace with real parent/guardian quote in Spanish (or bilingual) + signed media/quote release — Spanish-speaking NEST family preferred }}',
  },
  {
    quote:
      "I've taught in four schools. I stay at Fremont because the staff here actually talks to each other — about kids, about what's working, about what isn't. When I needed support, I got it. That's rare.",
    name: 'Placeholder name',
    role: 'Teacher · [subject] · [X] years at Fremont',
    isPlaceholder: true,
    needs:
      '{{ NEEDS: replace with real teacher or staff quote + permission — ideally a veteran teacher who stayed through the transition }}',
  },
  {
    quote:
      "Fremont was the first school where I felt like I could be my full self — and still be taken seriously academically. The Queer Advisory gave me a community I didn't know I needed. My advisor pushed me into AP English. I passed.",
    name: 'Placeholder name',
    role: 'Class of 2024 · Media Academy',
    isPlaceholder: true,
    needs:
      '{{ NEEDS: replace with real quote from an LGBTQ+ student or alum — confirm with Queer Advisory or GSA coordinator — signed media/quote release required }}',
  },
]

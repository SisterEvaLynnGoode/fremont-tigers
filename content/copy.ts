// All English copy for the Fremont Tigers recruitment site.
// Sources: 2024 WASC self-study + fremont.ousd.org
// To add a language: duplicate this file and translate the values.

export const HERO_VIDEO_AVAILABLE = true // set true after dropping video files in /public/hero/

export const site = {
  name: 'Fremont High School',
  wordmark: 'FREMONT',
  lockup: 'TIGERS · EST. 1914',
  tagline: 'Rooted in East Oakland, rising together.',
  address: '4610 Foothill Boulevard, Oakland, CA 94601',
  phone: '(510) 879-2302',
  instagram: '@fremonttigers',
  enrollUrl: 'https://www.ousd.org/enroll',
  donateUrl: 'https://www.classy.org/checkout/donation?eid=110799',
  officialUrl: 'https://fremont.ousd.org',
  calendarUrl: 'https://fremont.ousd.org/calendar',
  staffUrl: 'https://fremont.ousd.org/staff',
  partnersUrl: 'https://fremont.ousd.org/staff/community-partners',
  alumniUrl: 'https://fremont.ousd.org/community/alumni-donate-your-yearbook',
  nonDiscriminationUrl: 'https://fremont.ousd.org/non-discrimination-policy',
  accessibilityUrl: 'https://fremont.ousd.org/accessibility',
  disclaimerText:
    'This is a community showcase site for Fremont High School. For official information, visit fremont.ousd.org.',
}

export const hero = {
  eyebrow: 'East Oakland · Since 1914',
  headline: 'This is Fremont.',
  subline: 'Rooted in East Oakland, rising together.',
  line2: 'Real pathways. Real teachers. Real community.',
  stats: [
    { value: '1,186', label: 'students enrolled' },
    { value: '76%', label: 'graduation rate · up from 65% in 2020' },
    { value: '5+', label: 'career academies and pathways' },
  ],
  cta: 'Come see for yourself.',
  devBanner:
    '{{ NEEDS: hero video files — run prep_scrub_video.bat on Higgsfield clips then drop fremont_scrub.mp4, fremont_scrub.webm, and fremont_poster.jpg into /public/hero/ — then set HERO_VIDEO_AVAILABLE = true in content/copy.ts }}',
}

export const welcome = {
  eyebrow: 'About Fremont',
  headline: 'Welcome to Fremont.',
  body: [
    'Fremont High School is a community school serving approximately 1,186 students in East Oakland — and growing. Since new campus facilities opened, enrollment has climbed by nearly 30%. About 90% of students choose Fremont as their first choice. Our student body is predominantly Latino and African American, with a rich mix of languages, cultures, and stories. Nearly all of our students come from working families.',
    'Fremont is organized into small learning communities and career academies — architecture, media, newcomer support, and more — so every student belongs to something smaller within our 1,186-person school. Everyone has a counselor, an advisor, and a pathway. No one is just a number.',
    'As a Title I community school, Fremont wraps real services around students: an on-campus health center, mental health counselors, restorative justice staff, and more than eight community partners. We believe academics happen in the context of a whole life — and we build our programs accordingly.',
  ],
  stats: [
    { value: '~1,186', label: 'students enrolled', source: 'WASC 2023–24' },
    { value: '110', label: 'years serving East Oakland', source: 'Est. 1914' },
    { value: '5+', label: 'career pathways', source: 'WASC Programs' },
    { value: '8', label: 'community partners', source: 'fremont.ousd.org' },
  ],
}

export const fremontWay = {
  eyebrow: 'Academies & Programs',
  headline: 'The Fremont way.',
  subhead: 'Every student at Fremont belongs to a pathway. Here\'s what that looks like.',
}

export const trajectory = {
  eyebrow: 'By the numbers',
  headline: 'Where we are. Where we\'re heading.',
  subhead:
    'We believe families deserve the truth. Here\'s where Fremont has grown — and what we\'re still working on.',
  workingOnHeadline: 'What we\'re working on',
  workingOnBody:
    "We're a school in transition. Our state test scores remain below where we want them to be — Fremont sits in the state's lowest performance band on math, ELA, and science, and we're investing heavily in literacy intervention across every subject, smaller 9th-grade Algebra classes, two full-time literacy coaches, and English Learner reclassification supports. We tell you this because you deserve a real picture, not a polished one. We believe in the work. And we believe in our students.",
  sourceNote: 'Source: 2024 WASC self-study. Ask us anything.',
}

export const voices = {
  eyebrow: 'Voices of Fremont',
  headline: 'From the people who know it best.',
  placeholderNote:
    'The quotes below are realistic example copy. Replace each with a real quote once you have signed media releases.',
}

export const visitApply = {
  eyebrow: 'Join us',
  visitHeadline: 'Come visit.',
  visitBody:
    'The best way to understand Fremont is to walk through it. Principal Baez hosts Café con la Dirección — an informal coffee conversation in Spanish and English — where families can ask questions, share concerns, and hear directly from school leadership. Check the calendar for upcoming visit days and open-house events.',
  visitCta: 'See upcoming events',
  visitCtaUrl: 'https://fremont.ousd.org/calendar',
  visitPlaceholder:
    '{{ NEEDS: list of upcoming Coffee with the Principal dates and any open-house events — add to fremont.ousd.org/calendar or pass to the site maintainer }}',
  enrollHeadline: 'Or enroll now.',
  enrollBody:
    'Enrollment at Fremont — like all Oakland public schools — is managed by Oakland Unified School District. You can apply online at any time during the enrollment window.',
  enrollCta: 'Start enrollment',
  enrollCtaUrl: 'https://www.ousd.org/enroll',
  enrollCaption:
    'Enrollment is handled by Oakland Unified School District. This link takes you to the official OUSD portal.',
}

export const involved = {
  eyebrow: 'Get involved',
  headline: 'Fremont runs on community.',
  subhead: 'There are three direct ways to support our students.',
  donate: {
    headline: 'Donate',
    body: 'Your gift directly supports programs, field trips, student events, and the wraparound services that keep our students in school and on track. Every dollar stays close to East Oakland.',
    cta: 'Make a donation',
    ctaUrl: 'https://www.classy.org/checkout/donation?eid=110799',
  },
  partner: {
    headline: 'Become a community partner',
    body: 'Fremont\'s eight community partners — including Californians for Justice, Refugee & Immigrant Transitions, Family Violence Law Center, Oakland Kids First, and The BLOC LOVE Foundation — make our community school model possible. If your organization works with East Oakland youth, let\'s talk.',
    cta: 'Meet our partners',
    ctaUrl: 'https://fremont.ousd.org/staff/community-partners',
  },
  alumni: {
    headline: 'Alumni',
    body: 'Once a Tiger, always a Tiger. Connect with the Fremont alumni network, share your story, and donate a yearbook to keep our school\'s history alive.',
    cta: 'Alumni community',
    ctaUrl: 'https://fremont.ousd.org/community/alumni-donate-your-yearbook',
  },
}

export const inquiry = {
  eyebrow: 'Stay in touch',
  headline: 'Want to hear more from Fremont?',
  body: 'Drop your info and someone from our team will reach out within three school days. We don\'t share your information with anyone outside Fremont.',
  privacy:
    'This form goes only to Fremont staff. We respond within three school days.',
  submitLabel: 'Send',
  successMessage: 'Thanks — we\'ll be in touch within three school days.',
}

export const footer = {
  tagline: site.tagline,
  disclaimer: site.disclaimerText,
  copyright: `© Oakland Unified School District ${new Date().getFullYear()}`,
  navLinks: [
    { label: 'About Fremont', href: '#welcome' },
    { label: 'Academies & programs', href: '#fremont-way' },
    { label: 'By the numbers', href: '#trajectory' },
    { label: 'Visit & enroll', href: '#visit' },
    { label: 'For families', href: '#families' },
    { label: 'Get involved', href: '#involved' },
    { label: 'Contact us', href: '#inquiry' },
  ],
  socialLinks: [
    { label: 'Instagram @fremonttigers', href: 'https://instagram.com/fremonttigers' },
    { label: 'OUSD YouTube', href: 'https://www.youtube.com/user/oaklandunified' },
    { label: 'OUSD Facebook', href: 'https://www.facebook.com/oaklandunified' },
  ],
}

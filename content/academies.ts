// Academy and program card data.
// Descriptions sourced from WASC "School Programs and Structures" + fremont.ousd.org program pages.

export interface Academy {
  id: string
  eyebrow: string
  title: string
  description: string
  href: string
  external: boolean
  needsLink?: boolean
}

export const academies: Academy[] = [
  {
    id: 'ninth-grade-house',
    eyebrow: 'Freshman community',
    title: '9th Grade House',
    description:
      'A tight-knit freshman community where a team of ~13 teachers, a counselor, and a case manager work together so every first-year student feels known. Includes a summer bridge program and an Academy "Wheel" that lets students experience Architecture and Media before they choose their path in 10th grade.',
    href: 'https://fremont.ousd.org/academics-programs/9th-grade-house',
    external: true,
  },
  {
    id: 'architecture-academy',
    eyebrow: 'Linked Learning · Silver certified',
    title: 'Architecture Academy',
    description:
      'A four-year career pathway in architecture, engineering, construction, and skilled trades. Students build real portfolios through hands-on projects, present at an annual design exhibition, and gain work-based experience with industry partners. A California Partnership Academy, Silver certified by the Linked Learning Alliance.',
    href: 'https://fremont.ousd.org/academics-programs/architecture-academy',
    external: true,
  },
  {
    id: 'media-academy',
    eyebrow: 'Founded 1986 · Linked Learning · Silver certified',
    title: 'Media Academy',
    description:
      'One of the oldest media programs in the country. Students master video production, graphic design, journalism, and virtual reality — with dual-enrollment options at Peralta Colleges and real internship opportunities. A California Partnership Academy, Silver certified by the Linked Learning Alliance.',
    href: 'https://fremont.ousd.org/academics-programs/media-academy',
    external: true,
  },
  {
    id: 'nest',
    eyebrow: 'Newcomer support · ~300 students',
    title: 'N.E.S.T. Program',
    description:
      'Newcomer Educational Support and Transition — Fremont\'s acclaimed program for recently arrived immigrant students in grades 9–12. Double-block ELD classes, sheltered content courses, a bilingual counselor, and wraparound services including case management for unaccompanied minors. A district model.',
    href: 'https://fremont.ousd.org/academics-programs/nest-program',
    external: true,
  },
  {
    id: 'tigers4hire',
    eyebrow: 'Career readiness',
    title: 'Tigers4Hire',
    description:
      'Connects students to real jobs in the East Oakland community. Students with work permits averaged a 3.04 GPA and 90.8% attendance — proof that Fremont meets students where they are and makes it work.',
    href: 'https://fremont.ousd.org/academics-programs/tigers4hire',
    external: true,
  },
  {
    id: 'restorative-justice',
    eyebrow: 'School culture',
    title: 'Restorative Justice',
    description:
      'Led by coordinator Tatiana Chaterji since 2017, Fremont\'s peer-led RJ program creates circles to build community (Tier 1), repair harm (Tier 2), and support students returning from suspension (Tier 3). Culture Keepers — a team of four dedicated staff — anchor the program daily.',
    href: 'https://fremont.ousd.org/academics-programs/restorative-justice',
    external: true,
  },
  {
    id: 'tiger-clinic',
    eyebrow: 'On-site health center · free to all students',
    title: 'Tiger Clinic',
    description:
      'Fremont\'s Wellness Center, operated by La Clínica de la Raza, opened on campus in 2021. Free medical, dental, behavioral health, and wraparound services for all students regardless of insurance or citizenship — Monday through Friday, 8:30 am to 4:30 pm, with daily drop-in hours.',
    href: 'https://fremont.ousd.org/staff/tiger-clinic',
    external: true,
  },
]

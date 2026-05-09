import type { Metadata } from 'next'
import './globals.css'
import { fraunces, inter, jetbrainsMono } from './fonts'
import { Providers } from './providers'
import { SkipLink } from '@/components/layout/SkipLink'
import { Footer } from '@/components/layout/Footer'
import { StickyEnrollBar } from '@/components/layout/StickyEnrollBar'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://choosefremonttigers.org'
  ),
  title: 'Fremont High School — Rooted in East Oakland, rising together.',
  description:
    'Fremont High School serves ~1,186 students in East Oakland through career academies, newcomer support, and wraparound community services. Learn about our programs and enroll today.',
  openGraph: {
    title: 'Fremont High School — East Oakland',
    description:
      'Real pathways. Real teachers. Real community. Explore Fremont\'s academies, programs, and enrollment information.',
    images: ['/campus/fremont-entrance.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <SkipLink />
        <Providers>
          {children}
          <Footer />
          <StickyEnrollBar />
        </Providers>
      </body>
    </html>
  )
}

import { HERO_VIDEO_AVAILABLE } from '@/content/copy'
import { HeroFallback } from '@/components/hero/HeroFallback'
import { ScrubVideoHero } from '@/components/hero/ScrubVideoHero'
import { WelcomeSection } from '@/components/welcome/WelcomeSection'
import { AcademyGrid } from '@/components/fremont-way/AcademyGrid'
import { Trajectory } from '@/components/trajectory/Trajectory'
import { Testimonials } from '@/components/voices/Testimonials'
import { VisitAndApply } from '@/components/visit/VisitAndApply'
import { FamiliesFAQ } from '@/components/families/FamiliesFAQ'
import { GetInvolved } from '@/components/involved/GetInvolved'
import { InquiryForm } from '@/components/inquiry/InquiryForm'

export default function Home() {
  return (
    <main id="main-content">
      {HERO_VIDEO_AVAILABLE ? <ScrubVideoHero /> : <HeroFallback />}
      <WelcomeSection />
      <AcademyGrid />
      <Trajectory />
      <Testimonials />
      <VisitAndApply />
      <FamiliesFAQ />
      <GetInvolved />
      <InquiryForm />
    </main>
  )
}

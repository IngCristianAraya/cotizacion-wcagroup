import Hero from '@/components/Hero'
import ComparisonSection from '@/components/ComparisonSection'
import ProjectQuoteCalculator from '@/components/ProjectQuoteCalculator'
import TechnologiesSection from '@/components/TechnologiesSection'
import TimelineSection from '@/components/TimelineSection'
import CtaSection from '@/components/CtaSection'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ComparisonSection />
      <ProjectQuoteCalculator />
      <TechnologiesSection />
      <TimelineSection />
      <CtaSection />
    </main>
  )
}
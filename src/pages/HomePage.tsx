import { HeroSection } from '../components/HeroSection'
import { ImageShowcaseSection } from '../components/ImageShowcaseSection'
import { PricingSection } from '../components/PricingSection'
import { RealityStrip } from '../components/RealityStrip'
import { ScrollytellingSection } from '../components/ScrollytellingSection'
import { WorkspaceSection } from '../components/WorkspaceSection'
import { type PlanOptionId } from '../data/passlineData'
import { type RoutePath } from '../hooks/useRouter'

interface HomePageProps {
  onNavigate: (to: RoutePath) => void
  onOpenDemo: (planId?: PlanOptionId, customModules?: string[]) => void
}

export function HomePage({ onNavigate, onOpenDemo }: HomePageProps) {
  return (
    <>
      <HeroSection onNavigate={onNavigate} onOpenDemo={onOpenDemo} />
      <RealityStrip />
      <ScrollytellingSection />
      <WorkspaceSection />
      <ImageShowcaseSection onNavigate={onNavigate} />
      <PricingSection
        onOpenDemo={onOpenDemo}
        onNavigate={onNavigate}
        showCalculatorLink
      />
    </>
  )
}

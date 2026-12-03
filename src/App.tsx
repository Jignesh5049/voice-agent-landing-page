import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { RealityStrip } from './components/RealityStrip'
import { OrderAnatomySection } from './components/OrderAnatomySection'
import { PlatformBentoSection } from './components/PlatformBentoSection'
import { UnifiedEngineSection } from './components/UnifiedEngineSection'
import { PricingSection } from './components/PricingSection'
import { FooterCtaSection } from './components/FooterCtaSection'
import { DemoModal } from './components/DemoModal'
import { type PlanOptionId } from './data/passlineData'

export function App() {
  const [demoOpen, setDemoOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<PlanOptionId>('voice-qr-billing')
  const [initialCustomModules, setInitialCustomModules] = useState<string[]>([])
  const [replaySignal, setReplaySignal] = useState(0)

  const handleOpenDemo = (planId?: PlanOptionId, customModules?: string[]) => {
    if (planId) {
      setSelectedPlan(planId)
    }
    setInitialCustomModules(customModules ?? [])
    setDemoOpen(true)
  }

  const handleTestVoiceCashier = () => {
    const el = document.getElementById('live-demo')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setReplaySignal((n) => n + 1)
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1613]">
      <Navbar onOpenDemo={() => handleOpenDemo()} />

      <main>
        <HeroSection onOpenDemo={handleOpenDemo} replaySignal={replaySignal} />
        <RealityStrip />
        <OrderAnatomySection />
        <PlatformBentoSection />
        <UnifiedEngineSection />
        <PricingSection onOpenDemo={handleOpenDemo} />
      </main>

      <FooterCtaSection
        onOpenDemo={() => handleOpenDemo()}
        onTestVoiceCashier={handleTestVoiceCashier}
      />

      <DemoModal
        open={demoOpen}
        initialPlan={selectedPlan}
        initialCustomModules={initialCustomModules}
        onClose={() => setDemoOpen(false)}
      />
    </div>
  )
}

export default App

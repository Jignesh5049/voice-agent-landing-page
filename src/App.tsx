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

export function App() {
  const [demoOpen, setDemoOpen] = useState(false)
  const [selectedTier, setSelectedTier] = useState<string | undefined>(undefined)
  const [replaySignal, setReplaySignal] = useState(0)

  const handleOpenDemo = (tier?: string) => {
    setSelectedTier(tier)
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
      <Navbar onOpenDemo={handleOpenDemo} />

      <main>
        <HeroSection onOpenDemo={handleOpenDemo} replaySignal={replaySignal} />
        <RealityStrip />
        <OrderAnatomySection />
        <PlatformBentoSection />
        <UnifiedEngineSection />
        <PricingSection onOpenDemo={handleOpenDemo} />
      </main>

      <FooterCtaSection
        onOpenDemo={handleOpenDemo}
        onTestVoiceCashier={handleTestVoiceCashier}
      />

      <DemoModal
        open={demoOpen}
        initialTier={selectedTier}
        onClose={() => setDemoOpen(false)}
      />
    </div>
  )
}

export default App

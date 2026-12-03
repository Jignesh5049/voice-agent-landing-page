import { useState } from 'react'
import { DemoModal } from './components/DemoModal'
import { FooterCtaSection } from './components/FooterCtaSection'
import { Navbar } from './components/Navbar'
import { type PlanOptionId } from './data/passlineData'
import { useRouter } from './hooks/useRouter'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { ContactPage } from './pages/ContactPage'
import { FloorExperiencePage } from './pages/FloorExperiencePage'
import { HomePage } from './pages/HomePage'
import { PlatformPage } from './pages/PlatformPage'
import { PricingPage } from './pages/PricingPage'

export function App() {
  useSmoothScroll()
  const { path, navigate } = useRouter()

  const [demoOpen, setDemoOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<PlanOptionId>('voice-qr-billing')
  const [initialCustomModules, setInitialCustomModules] = useState<string[]>([])

  const handleOpenDemo = (planId?: PlanOptionId, customModules?: string[]) => {
    if (planId) {
      setSelectedPlan(planId)
    }
    setInitialCustomModules(customModules ?? [])
    setDemoOpen(true)
  }

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      {/* Subtle Tactile Paper Grain */}
      <div className="paper-grain fixed inset-0 z-50 pointer-events-none" aria-hidden="true" />

      <Navbar
        currentPath={path}
        onNavigate={navigate}
        onOpenDemo={handleOpenDemo}
      />

      <main key={path} className="animate-page-enter">
        {path === '/' && <HomePage onNavigate={navigate} onOpenDemo={handleOpenDemo} />}
        {path === '/platform' && (
          <PlatformPage onNavigate={navigate} onOpenDemo={handleOpenDemo} />
        )}
        {path === '/floor-experience' && (
          <FloorExperiencePage onOpenDemo={handleOpenDemo} />
        )}
        {path === '/pricing' && <PricingPage onOpenDemo={handleOpenDemo} />}
        {path === '/contact' && <ContactPage />}
      </main>

      <FooterCtaSection
        onNavigate={navigate}
        onOpenDemo={() => handleOpenDemo()}
        compact={path === '/contact'}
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

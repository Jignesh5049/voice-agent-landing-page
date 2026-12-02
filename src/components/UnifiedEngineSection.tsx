import { ArrowRight } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const CHANNELS = [
  {
    name: 'AI Phone Cashier',
    status: 'LIVE TODAY',
    isLive: true,
    detail: 'Inbound voice calls answered in 0.6s with live menu & modifier enforcement.',
  },
  {
    name: 'WhatsApp Ordering',
    status: 'NEXT',
    isLive: false,
    detail: 'Text & voice-note ordering connected directly to the same menu and KDS.',
  },
  {
    name: 'Walk-In POS',
    status: 'ROADMAP',
    isLive: false,
    detail: 'Counter register sharing identical modifiers, loyalty, and Z-Reports.',
  },
]

const CORE_CAPABILITIES = [
  'Live Menu & 86 Sync',
  'Kitchen & Thermal Queue',
  'Customer CRM & Loyalty',
  'Unified Z-Reports',
]

export function UnifiedEngineSection() {
  const { ref, visible } = useReveal()

  return (
    <section className="border-y border-[#E6DFD5] bg-[#F2ECE2] py-24 sm:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-5 transition-all duration-700 sm:px-8 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8F847A]">
            BUILT ON ONE ENGINE
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#1C1613] sm:text-5xl">
            One restaurant core. Every ordering channel{' '}
            <em className="italic text-[#C84B24]">plugged in</em>.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#625850]">
            Passline isn’t a standalone voice bot taped onto an old cash register. Your phone line
            runs on the exact same menu, kitchen queue, and customer ledger built to unify
            WhatsApp and walk-in service next.
          </p>
        </div>

        {/* Horizontal Architectural Diagram */}
        <div className="mt-14">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {CHANNELS.map((channel) => (
              <div
                key={channel.name}
                className={`rounded-xl border p-6 ${
                  channel.isLive
                    ? 'border-[#1C1613] bg-white'
                    : 'border-[#E6DFD5] bg-[#FAF7F2]/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-semibold text-[#1C1613]">{channel.name}</span>
                  {channel.isLive ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2E6F4E]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                      {channel.status}
                    </span>
                  ) : (
                    <span className="rounded-full border border-[#E6DFD5] bg-[#F2ECE2] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#8F847A]">
                      {channel.status}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#625850]">{channel.detail}</p>
              </div>
            ))}
          </div>

          {/* Bus Hairlines */}
          <div className="hidden grid-cols-3 md:grid" aria-hidden="true">
            <div className="flex justify-center">
              <div className="h-7 w-px bg-[#1C1613]" />
            </div>
            <div className="flex justify-center">
              <div className="h-7 w-px bg-[#D7CEC2]" />
            </div>
            <div className="flex justify-center">
              <div className="h-7 w-px bg-[#D7CEC2]" />
            </div>
          </div>
          <div className="my-4 flex justify-center md:hidden" aria-hidden="true">
            <div className="h-6 w-px bg-[#D7CEC2]" />
          </div>

          {/* Shared Core Engine Strip */}
          <div className="rounded-xl border border-[#1C1613] bg-[#161210] p-6 text-[#F5EFE6] sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#2B2420] pb-5 lg:flex-row lg:items-center">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#E05A2B]">
                  PASSLINE UNIFIED CORE · THE VELNIX
                </div>
                <div className="mt-1 font-serif text-2xl text-[#F5EFE6]">
                  Single source of truth for menus, kitchens, and repeat guests
                </div>
              </div>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#A99E93]">
                <span>Real-time MCP &amp; WebSocket bus</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#E05A2B]" />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap}
                  className="rounded-lg border border-[#2B2420] bg-[#1D1815] px-4 py-3 font-mono text-xs text-[#F5EFE6]"
                >
                  <span className="mr-2 text-[#E05A2B]">0{idx + 1}</span>
                  {cap}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

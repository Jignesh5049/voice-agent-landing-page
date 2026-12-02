import { ArrowRight } from 'lucide-react'

const CHANNELS = [
  {
    name: 'AI Phone Cashier',
    status: 'Live today',
    isLive: true,
    detail: 'Inbound voice calls answered in 0.6s with live menu and modifier enforcement.',
  },
  {
    name: 'WhatsApp Ordering',
    status: 'Next',
    isLive: false,
    detail: 'Text and voice-note ordering connected directly to the same menu and KDS.',
  },
  {
    name: 'Walk-In POS',
    status: 'Roadmap',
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
  return (
    <section className="border-y border-[#1C1613]/10 bg-[#F2ECE2] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#625850]">Built on one engine</p>
          <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1613] sm:text-5xl">
            One restaurant core. Every ordering channel plugged in
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#625850]">
            Passline isn’t a standalone voice bot taped onto an old cash register. Your phone line
            runs on the exact same menu, kitchen queue, and customer ledger built to unify
            WhatsApp and walk-in service next.
          </p>
        </div>

        {/* Horizontal Architectural Diagram */}
        <div className="mt-12">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {CHANNELS.map((channel) => (
              <div
                key={channel.name}
                className={`rounded-xl border p-6 ${
                  channel.isLive
                    ? 'border-[#1C1613]/25 bg-white shadow-[0_1px_2px_rgba(28,22,19,0.04)]'
                    : 'border-[#1C1613]/10 bg-[#FAF7F2]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-medium text-[#1C1613]">{channel.name}</span>
                  {channel.isLive ? (
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#2E6F4E]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                      {channel.status}
                    </span>
                  ) : (
                    <span className="rounded-md border border-[#1C1613]/10 bg-[#F2ECE2] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#8F847A]">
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
              <div className="h-6 w-px bg-[#1C1613]/30" />
            </div>
            <div className="flex justify-center">
              <div className="h-6 w-px bg-[#1C1613]/15" />
            </div>
            <div className="flex justify-center">
              <div className="h-6 w-px bg-[#1C1613]/15" />
            </div>
          </div>
          <div className="my-4 flex justify-center md:hidden" aria-hidden="true">
            <div className="h-6 w-px bg-[#1C1613]/15" />
          </div>

          {/* Shared Core Engine Strip */}
          <div className="rounded-2xl border border-[#1C1613] bg-[#161210] p-6 text-[#F5EFE6] sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#F5EFE6]/10 pb-5 lg:flex-row lg:items-center">
              <div>
                <div className="font-mono text-xs text-[#A99E93]">
                  Passline unified core · The Velnix
                </div>
                <div className="mt-1 font-serif text-2xl font-normal text-[#F5EFE6]">
                  Single source of truth for menus, kitchens, and repeat guests
                </div>
              </div>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#A99E93]">
                <span>Real-time MCP &amp; WebSocket bus</span>
                <ArrowRight className="h-4 w-4 text-[#A99E93]" strokeWidth={1.5} />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap}
                  className="rounded-lg border border-[#F5EFE6]/10 bg-[#1D1815] px-4 py-3 font-mono text-xs text-[#F5EFE6]"
                >
                  <span className="mr-2 text-[#8F847A]">0{idx + 1}</span>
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

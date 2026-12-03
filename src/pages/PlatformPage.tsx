import { useState } from 'react'
import { Cpu, Globe2, HardDrive, Radio, ShieldCheck } from 'lucide-react'
import {
  ARCHITECTURE_PIPELINE,
  HARDWARE_COMPATIBILITY,
  LANGUAGE_SAMPLES,
  type LanguageSample,
  type PlanOptionId,
} from '../data/passlineData'
import { type RoutePath } from '../hooks/useRouter'
import { AnimatedArrowIcon, AnimatedCalendarIcon } from '../components/AnimatedIcons'
import { AcousticWaveform, EditorialReveal, FadeSlide } from '../components/MotionPrimitives'

interface PlatformPageProps {
  onNavigate: (to: RoutePath) => void
  onOpenDemo: (planId?: PlanOptionId) => void
}

export function PlatformPage({ onNavigate, onOpenDemo }: PlatformPageProps) {
  const [selectedLangId, setSelectedLangId] = useState<LanguageSample['id']>('english-in')
  const [waveSpeaker, setWaveSpeaker] = useState<'caller' | 'ai'>('ai')

  const activeSample =
    LANGUAGE_SAMPLES.find((s) => s.id === selectedLangId) ?? LANGUAGE_SAMPLES[0]

  const totalLatency = ARCHITECTURE_PIPELINE.reduce((sum, s) => sum + s.latencyMs, 0)

  return (
    <div className="bg-canvas text-ink">
      {/* Platform Hero */}
      <section className="relative overflow-hidden border-b border-border bg-canvas py-16 sm:py-24">
        <div className="bg-arch-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <FadeSlide immediate>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  <Cpu className="h-3.5 w-3.5" />
                  Passline Architecture
                </div>
              </FadeSlide>

              <EditorialReveal
                as="h1"
                immediate
                delayMs={60}
                segments={[
                  { text: 'Built for 90-decibel kitchens and' },
                  { text: 'sub-second', italic: true, accent: true },
                  { text: 'conversations.' },
                ]}
                className="mt-5 font-serif text-4xl font-normal leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl"
              />

              <FadeSlide immediate delayMs={180}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                  Generic voice bots stall on accents, loud fryers, and complex modifiers. Passline
                  is engineered from SIP edge to 80mm thermal pass specifically for high-volume
                  Indian restaurants.
                </p>
              </FadeSlide>

              <FadeSlide immediate delayMs={250}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenDemo('voice-only')}
                    className="group inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-paper-ticket transition-colors hover:bg-accent-hover"
                  >
                    <AnimatedCalendarIcon className="h-4 w-4" />
                    <span>Test Voice Sandbox</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/floor-experience')}
                    className="group inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-border-strong bg-surface px-6 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface-muted"
                  >
                    <span>See Floor &amp; QR Simulator</span>
                    <AnimatedArrowIcon className="h-4 w-4" />
                  </button>
                </div>
              </FadeSlide>
            </div>

            {/* Interactive Acoustic Diagnostic Monitor */}
            <FadeSlide immediate delayMs={200} className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian p-6 text-obsidian-text shadow-[0_24px_60px_rgba(22,20,18,0.18)]">
                <div className="flex items-center justify-between border-b border-obsidian-border pb-3 font-mono text-xs">
                  <span className="inline-flex items-center gap-2">
                    <Radio className="h-4 w-4 text-accent-glow" />
                    ACOUSTIC ENGINE MONITOR
                  </span>
                  <span className="rounded-full bg-olive/25 px-2.5 py-0.5 text-[10px] text-olive-bright">
                    {totalLatency}ms E2E
                  </span>
                </div>

                <div className="my-5 rounded-xl border border-obsidian-border bg-obsidian-elevated p-4">
                  <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-obsidian-muted">
                    <span>
                      Active Channel:{' '}
                      <strong className="text-obsidian-text">
                        {waveSpeaker === 'ai' ? 'Passline Neural Voice' : 'Caller Inbound (+91)'}
                      </strong>
                    </span>
                    <span>16kHz PCM</span>
                  </div>
                  <AcousticWaveform mode={waveSpeaker} active height={64} />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setWaveSpeaker('caller')}
                    className={`flex-1 cursor-pointer rounded-full border py-2 font-mono text-xs transition-colors ${
                      waveSpeaker === 'caller'
                        ? 'border-obsidian-text bg-obsidian-text font-semibold text-obsidian'
                        : 'border-obsidian-border bg-obsidian-elevated text-obsidian-muted hover:text-obsidian-text'
                    }`}
                  >
                    Caller Speech
                  </button>
                  <button
                    type="button"
                    onClick={() => setWaveSpeaker('ai')}
                    className={`flex-1 cursor-pointer rounded-full border py-2 font-mono text-xs transition-colors ${
                      waveSpeaker === 'ai'
                        ? 'border-accent bg-accent font-semibold text-paper-ticket'
                        : 'border-obsidian-border bg-obsidian-elevated text-obsidian-muted hover:text-obsidian-text'
                    }`}
                  >
                    Passline Reply
                  </button>
                </div>
              </div>
            </FadeSlide>
          </div>
        </div>
      </section>

      {/* Sub-Second Latency Pipeline */}
      <section className="bg-surface-muted py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <FadeSlide>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Latency Budget · {totalLatency}ms End-to-End
              </p>
            </FadeSlide>
            <EditorialReveal
              as="h2"
              delayMs={40}
              segments={[
                { text: 'Four deterministic hops from' },
                { text: 'ring to docket.', italic: true },
              ]}
              className="mt-3 font-serif text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ARCHITECTURE_PIPELINE.map((stage, idx) => (
              <FadeSlide key={stage.step} delayMs={60 + idx * 70}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-paper-ticket p-6 shadow-[0_8px_24px_rgba(22,20,18,0.04)]">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-accent font-semibold">STAGE {stage.step}</span>
                      <span className="rounded-full bg-surface-muted px-2.5 py-0.5 tabular-nums text-ink">
                        {stage.latencyMs}ms
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-normal text-ink">{stage.name}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {stage.summary}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-border pt-3 font-mono text-[11px] text-ink-muted">
                    {stage.spec}
                  </div>
                </div>
              </FadeSlide>
            ))}
          </div>
        </div>
      </section>

      {/* Indian Language & Accent Lab */}
      <section className="relative bg-obsidian py-20 text-obsidian-text sm:py-24">
        <div className="bg-arch-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <FadeSlide>
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent-glow">
                  <Globe2 className="h-3.5 w-3.5" />
                  Multilingual Voice Grounding
                </p>
              </FadeSlide>
              <EditorialReveal
                as="h2"
                delayMs={40}
                segments={[
                  { text: 'Trained on how India' },
                  { text: 'actually orders.', italic: true },
                ]}
                className="mt-3 font-serif text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-obsidian-text sm:text-5xl"
              />
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Language sample tabs">
              {LANGUAGE_SAMPLES.map((sample) => {
                const active = sample.id === selectedLangId
                return (
                  <button
                    key={sample.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedLangId(sample.id)}
                    className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
                      active
                        ? 'border-accent bg-accent font-medium text-paper-ticket'
                        : 'border-obsidian-border bg-obsidian-elevated text-obsidian-muted hover:text-obsidian-text'
                    }`}
                  >
                    {sample.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Caller & AI Exchange */}
            <div className="flex flex-col justify-between rounded-2xl border border-obsidian-border bg-obsidian-elevated p-6 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between border-b border-obsidian-border pb-3 font-mono text-xs text-obsidian-muted">
                  <span>{activeSample.label} · Live Utterance</span>
                  <span className="text-accent-glow">{activeSample.region}</span>
                </div>

                <div className="mt-5 space-y-5">
                  <div className="border-l-2 border-obsidian-border-strong pl-4">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-obsidian-muted">
                      Caller
                    </div>
                    <p className="mt-1.5 font-serif text-xl leading-snug text-obsidian-text">
                      {activeSample.callerLine}
                    </p>
                  </div>

                  <div className="border-l-2 border-accent-glow pl-4">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-accent-glow">
                      Passline AI Response
                    </div>
                    <p className="mt-1.5 font-serif text-xl leading-snug text-obsidian-text">
                      {activeSample.aiReply}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-obsidian-border pt-4 font-mono text-xs text-olive-bright">
                <ShieldCheck className="h-4 w-4" />
                Verified against Live Menu modifiers &amp; kitchen cutoff
              </div>
            </div>

            {/* Structured JSON Output */}
            <div className="overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian-elevated lg:col-span-5">
              <div className="flex items-center justify-between border-b border-obsidian-border px-5 py-3 font-mono text-xs text-obsidian-muted">
                <span>DISPATCH PAYLOAD</span>
                <span className="text-olive-bright">SCHEMA VALID</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-obsidian-text/90">
                <code>{activeSample.extractedJson}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Hardware & Telephony Compatibility */}
      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <FadeSlide>
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent">
                <HardDrive className="h-3.5 w-3.5" />
                Zero Lock-In Hardware Matrix
              </p>
            </FadeSlide>
            <EditorialReveal
              as="h2"
              delayMs={40}
              segments={[
                { text: 'Plugs into the thermal printers and' },
                { text: 'phone lines', italic: true },
                { text: 'you already own.' },
              ]}
              className="mt-3 font-serif text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HARDWARE_COMPATIBILITY.map((group, idx) => (
              <FadeSlide key={group.category} delayMs={60 + idx * 70}>
                <div className="h-full rounded-2xl border border-border bg-paper-ticket p-6">
                  <h3 className="border-b border-border pb-3 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    {group.category}
                  </h3>
                  <ul className="mt-4 space-y-4">
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <div className="text-sm font-medium text-ink">{item.name}</div>
                        <div className="mt-0.5 text-xs text-ink-secondary">{item.detail}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeSlide>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

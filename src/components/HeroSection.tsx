import { ArrowRight } from 'lucide-react'
import PenaltyGame from './PenaltyGame'

interface HeroSectionProps {
  onOpenChat: () => void
}

export default function HeroSection({ onOpenChat }: HeroSectionProps) {
  return (
    <section id="hero" className="relative -mt-16 pt-16">
      <div className="hero-backdrop" aria-hidden="true" />

      <div className="relative max-w-[1240px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-20 sm:pb-24 lg:min-h-[calc(100svh-4rem)] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px] gap-14 lg:gap-10 xl:gap-16 items-center">
        <div>
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
            New Delhi, India
            <span className="h-0.5 flex-1 max-w-[420px] bg-border-theme" aria-hidden="true" />
          </p>

          <h1 className="mt-8 sm:mt-9 font-heading font-bold uppercase text-ink text-[clamp(3.5rem,17vw,8.5rem)] lg:text-[7.25rem] xl:text-[9.5rem] leading-[0.82] tracking-[-0.045em]">
            <span className="block">Archit</span>
            <span className="block">Jagadeb</span>
          </h1>

          <p className="mt-7 max-w-[17em] font-medium text-ink text-[1.4rem] sm:text-4xl xl:text-[2.9rem] leading-[1.12] sm:leading-[1.12] xl:leading-[1.12] tracking-[-0.02em]">
            CS student building AI agents and{' '}
            <strong className="font-bold">a VR game that adapts to your focus.</strong>
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="hard-edge inline-flex items-center gap-3 h-[52px] pl-6 pr-2 rounded-full bg-surface text-ink font-medium"
            >
              See my work
              <span className="w-9 h-9 rounded-full bg-pop text-on-pop flex items-center justify-center">
                <ArrowRight size={17} strokeWidth={2.5} aria-hidden="true" />
              </span>
            </a>
            <button
              type="button"
              onClick={onOpenChat}
              className="inline-flex items-center gap-3 h-[52px] px-5 rounded-full border-2 border-dashed border-ink-subtle text-ink-muted font-medium hover:text-ink hover:border-edge transition-colors"
            >
              Ask my AI about me
              <span className="-rotate-2 px-2.5 py-0.5 rounded-full border border-edge bg-pop text-on-pop text-xs font-bold">
                it answers
              </span>
            </button>
          </div>
        </div>

        <div className="w-full max-w-md lg:max-w-none">
          <PenaltyGame />
          <p className="mt-5 text-sm text-ink-muted">
            The keeper is a small prediction model running in your browser. Nothing you do here is
            saved.
          </p>
        </div>
      </div>
    </section>
  )
}

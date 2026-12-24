import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { RESUME_URL } from '../data/links'

interface ContactSectionProps {
  onOpenChat: () => void
}

const EMAIL = 'architjagadeb2019@gmail.com'

const LINKS = [
  { label: 'GitHub', icon: '↗', href: 'https://github.com/architjagadeb' },
  { label: 'LinkedIn', icon: '↗', href: 'https://www.linkedin.com/in/archit-jagadeb-/' },
  { label: 'Instagram', icon: '↗', href: 'https://www.instagram.com/architjagadeb._/' },
  { label: 'Résumé', icon: '↓', href: RESUME_URL, download: true },
  { label: 'Buy me a coffee', icon: '☕', href: 'https://buymeacoffee.com/architjagadeb' },
]

export default function ContactSection({ onOpenChat }: ContactSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const glowY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <>
      <section id="contact" ref={ref} className="relative overflow-hidden bg-[var(--closer)]">
        <motion.div
          aria-hidden="true"
          className="closer-glow"
          style={{ y: reducedMotion ? 0 : glowY }}
        />

        <div className="relative max-w-[1240px] mx-auto px-5 sm:px-8 py-16 sm:py-[clamp(5rem,16vh,10rem)]">
          <h2 className="font-heading font-bold text-[2.75rem] sm:text-[clamp(3.5rem,8vw,6rem)] leading-[0.95] tracking-[-0.04em] text-ink">
            <span className="block">Let&apos;s build</span>
            <span className="block">something.</span>
          </h2>
          <p className="mt-6 max-w-[48ch] text-base sm:text-lg leading-[1.65] text-ink-muted">
            Looking for ML, data science and research internships, remote or in Delhi NCR. The
            fastest way to reach me is email.
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="mt-7 sm:mt-10 inline-block max-w-full break-words border-b-[3px] border-pop pb-1 text-[1.0625rem] sm:text-[clamp(1.125rem,3.2vw,2rem)] font-medium tracking-[-0.02em] text-ink"
          >
            {EMAIL}
          </a>

          <ul className="mt-7 sm:mt-10 flex flex-wrap gap-2 sm:gap-3">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.download
                    ? { download: true }
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[46px] px-3.5 sm:px-[18px] rounded-full border-2 border-edge bg-surface text-ink text-[15px] sm:text-base font-medium transition-colors hover:bg-ink hover:text-canvas"
                >
                  {link.label} <span aria-hidden="true">{link.icon}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 sm:mt-[clamp(3rem,8vh,5rem)] rounded-[14px] border-2 border-dashed border-[var(--dash)] p-6 sm:p-8 grid grid-cols-1 min-[700px]:grid-cols-[minmax(0,1fr)_auto] items-center gap-5 min-[700px]:gap-12">
            <div>
              <p className="text-lg font-bold text-ink">Not ready to email yet?</p>
              <p className="mt-2 max-w-[46ch] text-[15px] sm:text-base leading-[1.65] text-ink-muted">
                Ask Archit is a chatbot I built. It can tell you about my projects and internships.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenChat}
              className="hard-edge inline-flex items-center justify-center gap-2.5 h-12 px-5 rounded-full bg-pop text-on-pop font-medium"
            >
              Ask Archit <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-[var(--closer)] border-t-[1.5px] border-[var(--rule)] text-[15px] text-ink-muted">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-8 flex flex-wrap justify-between gap-x-6 gap-y-3">
          <span>Archit Jagadeb · New Delhi, India</span>
          <a href="#top" className="hover:text-ink transition-colors">
            Back to top <span aria-hidden="true">↑</span>
          </a>
          <span className="basis-full text-[13px]">
            Design inspired by{' '}
            <a
              href="https://www.aahil-khan.xyz/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline underline-offset-[3px]"
            >
              aahil-khan.xyz
            </a>
          </span>
        </div>
      </footer>
    </>
  )
}

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

interface Job {
  id: string
  company: string
  shortName: string
  role: string
  year: string
  period: string
  location: string
  lede: string
  points: ReactNode[]
  tags: string[]
}

const Strong = ({ children }: { children: ReactNode }) => (
  <strong className="font-bold text-ink">{children}</strong>
)

const JOBS: Job[] = [
  {
    id: 'job-iit-ropar',
    company: 'IIT Ropar',
    shortName: 'IIT Ropar',
    role: 'Research Intern',
    year: '2026',
    period: 'Jun – Dec 2026',
    location: 'Remote',
    lede: 'A VR game that trains attention in people with ADHD, and adjusts itself to how they’re doing.',
    points: [
      <>
        Designed attention-training mechanics that adapt their difficulty to{' '}
        <Strong>real-time behavioural signals</Strong>, such as how quickly someone can hold back a
        response.
      </>,
      <>
        Built the <Strong>neurofeedback pipeline</Strong> and game logic with clinical researchers,
        so the game responds while the player is still playing.
      </>,
      <>
        Tracked <Strong>symptom improvement</Strong> across repeated patient sessions.
      </>,
    ],
    tags: ['Python', 'VR', 'Neurofeedback', 'Cognitive neuroscience'],
  },
  {
    id: 'job-haryana-institute',
    company: 'Swarna Jayanti Haryana Institute for Fiscal Management',
    shortName: 'Haryana Institute',
    role: 'Data Collection Intern',
    year: '2026',
    period: 'Jun – Jul 2026',
    location: 'Gurugram, India',
    lede: 'Field research for a government-commissioned study of the skill gap in Haryana.',
    points: [
      <>
        Surveyed <Strong>100+ people</Strong> across Gurugram using KoboCollect, from young people
        and industry to officials and academics.
      </>,
      <>
        Ran <Strong>quality checks</Strong> on the survey data and delivered it on time, to support
        the Haryana Government&rsquo;s policy work.
      </>,
    ],
    tags: ['KoboCollect', 'Field surveys', 'Data quality'],
  },
  {
    id: 'job-inamigos',
    company: 'InAmigos Foundation',
    shortName: 'InAmigos Foundation',
    role: 'AI Web Development Intern',
    year: '2026',
    period: 'May – Jun 2026',
    location: 'Remote',
    lede: 'Designed and built a website for the foundation’s educational schemes.',
    points: [
      <>
        Designed the whole interface in <Strong>Figma</Strong>, then built and deployed it with
        HTML, CSS and JavaScript.
      </>,
      <>
        Used <Strong>Cursor</Strong> to turn the designs into responsive pages that look consistent
        across every section.
      </>,
    ],
    tags: ['Figma', 'HTML', 'CSS', 'JavaScript', 'Cursor'],
  },
]

export default function ExperienceSection() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<Record<string, boolean>>({ [JOBS[0].id]: true })
  const cards = useRef<(HTMLElement | null)[]>([])

  // The current job is the last one whose card has passed the middle of the screen.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const middle = window.innerHeight / 2
      let current = 0
      cards.current.forEach((card, i) => {
        if (card && card.getBoundingClientRect().top <= middle) current = i
      })
      setActive(current)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <section id="experience" className="relative bg-canvas border-b-2 border-edge">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-20 sm:pb-24 grid grid-cols-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] gap-9 lg:gap-20 items-start">
        <aside className="lg:sticky lg:top-[calc(62px+clamp(1.5rem,6vh,4rem))]">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
            Experience
            <span className="h-0.5 flex-1 max-w-[420px] bg-border-theme" aria-hidden="true" />
          </p>
          <h2 className="mt-3.5 font-heading font-bold text-3xl sm:text-4xl tracking-tight text-ink">
            Where I&apos;ve worked
          </h2>

          <ol className="hidden lg:grid gap-0.5 mt-8" aria-label="Jobs">
            {JOBS.map((job, i) => {
              const isActive = i === active
              return (
                <li key={job.id}>
                  <a
                    href={`#${job.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`grid grid-cols-[1.25rem_minmax(0,1fr)] gap-3 items-baseline px-3 py-[11px] rounded-lg transition-colors duration-[260ms] hover:text-ink hover:bg-[color-mix(in_srgb,var(--ink)_7%,transparent)] ${
                      isActive
                        ? 'text-ink bg-[color-mix(in_srgb,var(--ink)_6%,transparent)]'
                        : 'text-ink-muted'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-[9px] h-[9px] -translate-y-0.5 rounded-full border-[1.5px] border-current transition duration-[260ms] ease-out ${
                        isActive ? 'bg-pop scale-125' : ''
                      }`}
                    />
                    <span>
                      <b className="block text-[17px] font-medium tracking-[-0.01em]">
                        {job.shortName}
                      </b>
                      <span className="block mt-0.5 text-[13px]">
                        {job.role} · {job.year}
                      </span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ol>
        </aside>

        <MotionConfig reducedMotion="user">
          <div className="grid gap-6 lg:gap-9">
            {JOBS.map((job, i) => {
              const isOpen = !!open[job.id]
              const title = (
                <>
                  {job.role} <span className="font-normal text-ink-muted">at {job.company}</span>
                </>
              )
              return (
                // The outer element stays put so scroll positions are not affected by the reveal.
                <article
                  key={job.id}
                  id={job.id}
                  ref={(el) => {
                    cards.current[i] = el
                  }}
                  className="scroll-mt-[86px]"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="hard-edge rounded-[14px] bg-surface px-[18px] py-4 sm:p-8"
                  >
                    <p className="text-sm text-ink-muted">
                      <b className="text-[15px] font-medium text-ink">{job.period}</b> ·{' '}
                      {job.location}
                    </p>

                    <h3 className="mt-1.5 lg:mt-2.5 font-heading font-bold text-[1.2rem] sm:text-[1.4rem] leading-snug tracking-[-0.015em] text-ink">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`${job.id}-details`}
                        onClick={() => setOpen((prev) => ({ ...prev, [job.id]: !isOpen }))}
                        className="lg:hidden w-full min-h-[44px] flex items-center justify-between gap-3 text-left"
                      >
                        <span>{title}</span>
                        <ChevronDown
                          size={22}
                          strokeWidth={2.5}
                          aria-hidden="true"
                          className={`shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <span className="hidden lg:inline">{title}</span>
                    </h3>

                    <div id={`${job.id}-details`} className={`${isOpen ? 'block' : 'hidden'} lg:block`}>
                      <p className="mt-2.5 text-base sm:text-[17px] leading-[1.65] text-ink-muted">
                        {job.lede}
                      </p>
                      <ul className="mt-4 grid gap-2.5">
                        {job.points.map((point, n) => (
                          <li
                            key={n}
                            className="relative pl-[1.4rem] text-base sm:text-[17px] leading-[1.65] text-ink-muted before:absolute before:left-0 before:top-[0.62em] before:w-2 before:h-2 before:bg-pop before:border-[1.5px] before:border-edge"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                      <ul className="mt-5 flex flex-wrap gap-[7px]" aria-label="Skills used">
                        {job.tags.map((tag) => (
                          <li
                            key={tag}
                            className="px-2.5 py-1 rounded-lg border border-[var(--rule)] text-[13px] text-ink-muted"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </article>
              )
            })}
          </div>
        </MotionConfig>
      </div>
    </section>
  )
}

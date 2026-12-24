import { motion, MotionConfig } from 'framer-motion'

interface Entry {
  title: string
  details: string[]
  href?: string
}

const CARDS: { heading: string; entries: Entry[] }[] = [
  {
    heading: 'Education',
    entries: [
      {
        title: 'B.Tech Computer Science (Data Science)',
        details: ['The NorthCap University', 'Sept 2025 – April 2029'],
      },
    ],
  },
  {
    heading: 'Awards',
    entries: [
      { title: 'Runner-up', details: ['AI Innovex, The NorthCap University', 'Nov 2026'] },
      {
        title: '4th place overall',
        details: ['Murf AI Coding Challenge', 'June 2025'],
        href: '/work/barwars',
      },
    ],
  },
  {
    heading: 'Certifications',
    entries: [
      { title: 'Supervised Machine Learning', details: ['Stanford University · May 2026'] },
      { title: 'Model Context Protocol: Advanced Topics', details: ['Anthropic · Mar 2026'] },
      { title: 'IBM Data Science Professional', details: ['Coursera · Nov 2025'] },
      { title: 'Generative AI for Data Analytics', details: ['Udemy'] },
    ],
  },
]

export default function CredentialsSection() {
  return (
    <section id="credentials" className="border-b-2 border-edge">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-20 sm:pb-24">
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
          The rest of it
          <span className="h-0.5 flex-1 max-w-[420px] bg-border-theme" aria-hidden="true" />
        </p>
        <h2 className="mt-3.5 font-heading font-bold text-3xl sm:text-4xl tracking-tight text-ink">
          Education, awards, certifications
        </h2>

        <MotionConfig reducedMotion="user">
          <div className="mt-8 sm:mt-11 grid grid-cols-1 min-[900px]:grid-cols-3 gap-5">
            {CARDS.map((card) => (
              <motion.div
                key={card.heading}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="hard-edge rounded-[14px] bg-surface p-5 sm:p-7"
              >
                <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
                  {card.heading}
                </h3>
                <ul className="mt-[18px]">
                  {card.entries.map((entry, i) => (
                    <li
                      key={entry.title}
                      className={i > 0 ? 'mt-4 pt-4 border-t-[1.5px] border-[var(--rule)]' : ''}
                    >
                      <p className="font-bold tracking-[-0.01em] leading-7 text-ink">
                        {entry.href ? (
                          <a
                            href={entry.href}
                            className="underline decoration-pop decoration-[3px] underline-offset-[3px]"
                          >
                            {entry.title}
                          </a>
                        ) : (
                          entry.title
                        )}
                      </p>
                      {entry.details.map((line) => (
                        <p key={line} className="text-[15px] leading-[1.65] text-ink-muted">
                          {line}
                        </p>
                      ))}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </MotionConfig>
      </div>
    </section>
  )
}

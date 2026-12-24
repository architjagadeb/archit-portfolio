import { motion, MotionConfig } from 'framer-motion'
import { PROJECTS } from '../data/projects'
import GitHubContributions from './GitHubContributions'

export default function ProjectsSection() {
  return (
    <section id="work" className="relative bg-[var(--band-soft)] border-b-2 border-edge">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-20 sm:pb-24">
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
          Projects
          <span className="h-0.5 flex-1 max-w-[420px] bg-border-theme" aria-hidden="true" />
        </p>
        <h2 className="mt-3.5 font-heading font-bold text-3xl sm:text-4xl tracking-tight text-ink">
          Things I&apos;ve built
        </h2>

        <MotionConfig reducedMotion="user">
          <div className="mt-10 sm:mt-[52px] grid gap-14 lg:gap-[84px]">
            {PROJECTS.map((project, i) => {
              const href = `/work/${project.slug}`
              const flipped = i % 2 === 1
              return (
                <article key={project.slug}>
                  <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={`grid grid-cols-1 gap-7 lg:gap-16 items-center ${
                      flipped
                        ? 'lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]'
                        : 'lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]'
                    }`}
                  >
                    {/* Same link as the button below, so it is hidden from keyboards and screen readers. */}
                    <a
                      href={href}
                      tabIndex={-1}
                      aria-hidden="true"
                      className={`shot-frame block aspect-video p-2 sm:p-3.5 ${flipped ? 'lg:order-2' : ''}`}
                    >
                      <img
                        src={project.images[0].src}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover object-top rounded-lg"
                      />
                    </a>

                    <div>
                      <p className="text-[13px] tracking-[0.1em] text-ink-muted">
                        {String(i + 1).padStart(2, '0')} / {project.year} · {project.kind}
                      </p>
                      <h3 className="mt-2 font-heading font-bold text-[1.75rem] sm:text-[2.875rem] leading-[1.1] tracking-[-0.03em] text-ink">
                        {project.name}
                      </h3>
                      <p className="mt-1.5 text-base sm:text-lg text-ink-muted">{project.tagline}</p>
                      <p className="mt-4 max-w-[46ch] text-base sm:text-[17px] leading-[1.65] text-ink-muted">
                        {project.summary}
                      </p>
                      {project.award && <Award>{project.award}</Award>}
                      <StackList stack={project.stack} className="mt-[18px]" />
                      <a
                        href={href}
                        aria-label={`See the project: ${project.name}`}
                        className="hard-edge [--lift:3px] mt-6 inline-flex items-center gap-2.5 h-12 px-5 rounded-full bg-surface text-ink font-medium"
                      >
                        See the project <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </motion.div>
                </article>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 lg:mt-[84px]"
          >
            <GitHubContributions />
          </motion.div>
        </MotionConfig>
      </div>
    </section>
  )
}

export function Award({ children }: { children: string }) {
  return (
    <p className="mt-4 w-fit px-2.5 py-1 rounded-lg border-[1.5px] border-edge bg-pop text-on-pop text-[13px] font-medium">
      <span aria-hidden="true">🏆 </span>
      {children}
    </p>
  )
}

export function StackList({ stack, className = '' }: { stack: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-[7px] ${className}`} aria-label="Built with">
      {stack.map((item) => (
        <li
          key={item}
          className="px-2.5 py-1 rounded-lg border border-[var(--rule)] text-[13px] text-ink-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

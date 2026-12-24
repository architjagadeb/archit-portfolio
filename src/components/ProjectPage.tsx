import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS, type Project, type ProjectImage } from '../data/projects'
import { Award, StackList } from './ProjectsSection'

const LABEL =
  'pb-2 border-b border-[var(--rule)] text-xs font-medium uppercase tracking-[0.14em] text-ink-muted'

export default function ProjectPage({ project }: { project: Project }) {
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length]

  useEffect(() => {
    document.title = `${project.name} | Archit Jagadeb`
  }, [project])

  return (
    <main className="pt-[62px]">
      <article className="max-w-[1096px] mx-auto px-5 sm:px-8 pt-12 sm:pt-[70px] pb-12">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
          {project.year} · {project.kind}
        </p>
        <h1 className="mt-2.5 font-heading font-bold text-[2.5rem] sm:text-[4.25rem] leading-[1.05] tracking-[-0.035em] text-ink">
          {project.name}
        </h1>
        <p className="mt-3.5 text-xl sm:text-2xl text-ink-muted">{project.tagline}</p>
        {project.award && <Award>{project.award}</Award>}
        <p className="mt-4 max-w-[62ch] text-base sm:text-lg leading-[1.6] text-ink-muted">
          {project.summary}
        </p>

        <Screenshots images={project.images} />

        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_348px] gap-10 lg:gap-16 items-start">
          <section>
            <h2 className={LABEL}>What it does</h2>
            <ul className="mt-3.5 grid gap-3.5">
              {project.points.map((point) => (
                <li
                  key={point}
                  className="relative pl-6 text-base sm:text-[17px] leading-[1.65] text-ink-muted before:absolute before:left-0 before:top-[0.62em] before:w-2 before:h-2 before:bg-pop before:border-[1.5px] before:border-edge"
                >
                  {withBold(point)}
                </li>
              ))}
            </ul>
          </section>

          <aside className="hard-edge rounded-[14px] bg-surface p-5 sm:p-7">
            <h2 className={LABEL}>Built with</h2>
            <StackList stack={project.stack} className="mt-[18px]" />
            <div className="mt-5 grid gap-2">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between h-11 px-3.5 rounded-lg border-[1.5px] border-edge text-ink font-medium hover:bg-pop hover:text-on-pop transition-colors"
                >
                  {link.label}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </aside>
        </div>

        <footer className="mt-14 sm:mt-[70px] pt-4 border-t-2 border-border-theme flex flex-wrap justify-between gap-x-6">
          <a href="/#work" className="py-2 font-bold text-ink hover:underline underline-offset-4">
            <span aria-hidden="true">← </span>Back to all projects
          </a>
          <a
            href={`/work/${next.slug}`}
            className="py-2 text-ink-muted hover:text-ink hover:underline underline-offset-4"
          >
            Next: {next.name}
            <span aria-hidden="true"> →</span>
          </a>
        </footer>
      </article>
    </main>
  )
}

function withBold(text: string) {
  return text.split('**').map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-bold text-ink">
        {part}
      </strong>
    ) : (
      part
    )
  )
}

function Screenshots({ images }: { images: ProjectImage[] }) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  const goTo = (i: number) => {
    const el = track.current
    if (!el) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: i * el.clientWidth, behavior: still ? 'auto' : 'smooth' })
  }

  const several = images.length > 1
  const arrow =
    'shrink-0 w-11 h-11 rounded-full border-2 border-edge bg-surface text-ink flex items-center justify-center transition-colors enabled:hover:bg-pop enabled:hover:text-on-pop disabled:opacity-35'

  return (
    <div className="mt-10 sm:mt-[52px]" role="group" aria-label="Screenshots">
      <div
        ref={track}
        tabIndex={several ? 0 : undefined}
        onScroll={(e) => {
          const el = e.currentTarget
          setIndex(Math.round(el.scrollLeft / el.clientWidth))
        }}
        className="shot-frame flex aspect-video overflow-x-auto overflow-y-hidden snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, i) => (
          <div key={image.src} className="shrink-0 w-full h-full p-2 sm:p-3.5 snap-center">
            <img
              src={image.src}
              alt={image.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover object-top rounded-lg"
            />
          </div>
        ))}
      </div>

      {several && (
        <div className="mt-[18px] flex items-center gap-3">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous screenshot"
            className={arrow}
          >
            <span aria-hidden="true">←</span>
          </button>
          <div className="hidden sm:flex" aria-hidden="true">
            {images.map((image, i) => (
              <span
                key={image.src}
                onClick={() => goTo(i)}
                className="p-1 cursor-pointer"
              >
                <span
                  className={`block w-[9px] h-[9px] rounded-full border-[1.5px] border-edge transition ${
                    i === index ? 'bg-pop scale-125' : ''
                  }`}
                />
              </span>
            ))}
          </div>
          <span className="ml-auto text-[13px] tracking-[0.06em] tabular-nums text-ink-muted" aria-live="polite">
            {index + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === images.length - 1}
            aria-label="Next screenshot"
            className={arrow}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  )
}

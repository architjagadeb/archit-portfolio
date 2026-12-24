import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'

interface Day {
  date: string
  level: number
  count: number
}

const PROFILE_URL = 'https://github.com/architjagadeb'
const LEVELS = [0, 1, 2, 3, 4]

// An empty year holds the space while the real one loads, so the page does not jump.
const EMPTY: Day[] = Array.from({ length: 53 * 7 }, () => ({ date: '', level: 0, count: 0 }))

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en', { ...options, timeZone: 'UTC' })

const plural = (count: number) => `${count.toLocaleString('en')} contribution${count === 1 ? '' : 's'}`

export default function GitHubContributions() {
  const [days, setDays] = useState<Day[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [hover, setHover] = useState<{ text: string; x: number; y: number; shift: number } | null>(null)
  const body = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/contributions', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: { days: Day[] }) => setDays(data.days))
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true)
      })
    return () => controller.abort()
  }, [])

  // Small screens cannot fit a year, so start at the newest week.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth
  }, [days])

  const shown = days ?? EMPTY
  const weeks = Math.ceil(shown.length / 7)
  const total = shown.reduce((sum, day) => sum + day.count, 0)
  const title = days
    ? `${plural(total)} in the last year`
    : failed
      ? 'My GitHub contributions'
      : 'Loading GitHub contributions…'

  const showDay = (e: MouseEvent<SVGSVGElement>) => {
    const index = (e.target as SVGElement).dataset?.day
    if (!days || index === undefined || !body.current) return setHover(null)
    const day = days[Number(index)]
    const cell = (e.target as SVGElement).getBoundingClientRect()
    const box = body.current.getBoundingClientRect()
    const center = cell.left + cell.width / 2 - box.left
    // Slide the label left as the square nears the right edge, so it stays inside the card.
    const shift = Math.min(Math.max((center / box.width) * 100, 6), 94)
    setHover({
      text: `${day.count ? plural(day.count) : 'No contributions'} on ${format(day.date, { month: 'long', day: 'numeric' })}`,
      x: center,
      y: cell.top - box.top,
      shift,
    })
  }

  return (
    <div className="contrib hard-edge [--lift:6px] rounded-[14px] bg-surface p-5 sm:p-7">
      <h3 className="font-heading font-bold text-[1.1875rem] sm:text-[1.375rem] tracking-[-0.015em] text-ink">
        {title}
      </h3>

      <div
        ref={body}
        className="contrib-body relative mt-4 text-[13px] text-ink-muted"
        style={{ '--weeks': weeks } as CSSProperties}
      >
        {/* An empty chart would look like no contributions, so a failed one is left out. */}
        {!failed && (
          <div className="contrib-cal">
            <div className="contrib-days" aria-hidden="true">
              {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((label, i) => (
                <span key={i}>{label}</span>
              ))}
            </div>

            <div
              ref={scroller}
              onScroll={() => setHover(null)}
              className="contrib-scroll"
              tabIndex={0}
              role="group"
              aria-label={days ? `${title}, one square a day, newest on the right` : title}
            >
              <div className="contrib-months" aria-hidden="true">
                {days &&
                  monthLabels(days).map(({ week, name }) => (
                    <span key={week} style={{ gridColumnStart: week + 1 }}>
                      {name}
                    </span>
                  ))}
              </div>
              <svg
                className="contrib-grid"
                viewBox={`0 0 ${weeks * 13 - 3} 88`}
                aria-hidden="true"
                onMouseMove={showDay}
                onMouseLeave={() => setHover(null)}
              >
                {shown.map((day, i) => (
                  <rect
                    key={i}
                    data-day={i}
                    data-level={day.level}
                    x={Math.floor(i / 7) * 13 + 0.5}
                    y={(i % 7) * 13 + 0.5}
                    width="9"
                    height="9"
                    rx="1.5"
                  />
                ))}
              </svg>
            </div>
          </div>
        )}

        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4">
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] sm:min-h-[28px] text-ink underline underline-offset-[3px]"
          >
            {failed ? 'See them on GitHub' : 'architjagadeb'}
          </a>
          {!failed && (
            <span className="inline-flex items-center gap-[3px]" aria-hidden="true">
              <span className="mr-0.5">Less</span>
              {LEVELS.map((level) => (
                <i key={level} className="contrib-key" data-level={level} />
              ))}
              <span className="ml-0.5">More</span>
            </span>
          )}
        </div>

        {hover && (
          <div
            className="contrib-tip"
            aria-hidden="true"
            style={{ left: hover.x, top: hover.y, '--shift': `${hover.shift}%` } as CSSProperties}
          >
            {hover.text}
          </div>
        )}
      </div>
    </div>
  )
}

/** One label per month, above the first week that starts in it. */
function monthLabels(days: Day[]) {
  const labels: { week: number; name: string }[] = []
  for (let i = 0; i < days.length; i += 7) {
    const name = format(days[i].date, { month: 'short' })
    if (labels[labels.length - 1]?.name !== name) labels.push({ week: i / 7, name })
  }
  // Drop labels with no room before the next one or before the edge.
  const last = Math.ceil(days.length / 7)
  return labels.filter(({ week }, i) => (labels[i + 1]?.week ?? last) - week >= 2)
}

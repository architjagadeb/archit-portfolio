import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * A small go/no-go task: respond to circles, hold back on squares.
 * The response window tightens after a correct answer and relaxes after a
 * mistake, so the pace follows the player.
 */

const TRIALS = 16
const SQUARES = 5
const START_WINDOW = 900
const MIN_WINDOW = 420
const MAX_WINDOW = 1100
const CHART_MAX = MAX_WINDOW

type Shape = 'circle' | 'square'
type Outcome = 'hit' | 'miss' | 'held' | 'slip'
type Trial = { shape: Shape; outcome: Outcome; rt: number | null; window: number }
type Phase = 'idle' | 'running' | 'done'

function buildSequence(): Shape[] {
  // Open with two circles so the player finds the rhythm first.
  const rest: Shape[] = Array.from({ length: TRIALS - 2 }, (_, i) =>
    i < SQUARES ? 'square' : 'circle'
  )
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[rest[i], rest[j]] = [rest[j], rest[i]]
  }
  return ['circle', 'circle', ...rest]
}

function nextWindow(current: number, outcome: Outcome) {
  // Tapping a square costs more than a miss, so tapping everything never pays.
  const step = outcome === 'slip' ? 1.25 : outcome === 'miss' ? 1.1 : 0.94
  const next = current * step
  return Math.round(Math.min(MAX_WINDOW, Math.max(MIN_WINDOW, next)))
}

function feedbackFor(trial: Trial | undefined) {
  if (!trial) return 'Get ready'
  if (trial.outcome === 'hit') return `${trial.rt} ms`
  if (trial.outcome === 'miss') return 'Too slow'
  if (trial.outcome === 'slip') return 'That was a square'
  return 'Good hold'
}

export default function AttentionTask() {
  const [phase, setPhase] = useState<Phase>('idle')
  const [stimulus, setStimulus] = useState<Shape | null>(null)
  const [trials, setTrials] = useState<Trial[]>([])

  const stageRef = useRef<HTMLButtonElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const sequence = useRef<Shape[]>([])
  const log = useRef<Trial[]>([])
  const windowMs = useRef(START_WINDOW)
  const live = useRef<{ shape: Shape; shownAt: number } | null>(null)

  const queueNext = useCallback(() => {
    const index = log.current.length
    if (index >= TRIALS) {
      timer.current = window.setTimeout(() => setPhase('done'), 700)
      return
    }
    timer.current = window.setTimeout(() => {
      const shape = sequence.current[index]
      live.current = { shape, shownAt: performance.now() }
      setStimulus(shape)
      timer.current = window.setTimeout(() => settle(false), windowMs.current)
    }, 550 + Math.random() * 450)
  }, [])

  const settle = useCallback(
    (responded: boolean) => {
      const current = live.current
      if (!current) return
      window.clearTimeout(timer.current)
      live.current = null

      const outcome: Outcome =
        current.shape === 'circle'
          ? responded ? 'hit' : 'miss'
          : responded ? 'slip' : 'held'

      log.current = [
        ...log.current,
        {
          shape: current.shape,
          outcome,
          rt: responded ? Math.round(performance.now() - current.shownAt) : null,
          window: windowMs.current,
        },
      ]
      windowMs.current = nextWindow(windowMs.current, outcome)
      setTrials(log.current)
      setStimulus(null)
      queueNext()
    },
    [queueNext]
  )

  const reset = useCallback(() => {
    window.clearTimeout(timer.current)
    live.current = null
    log.current = []
    windowMs.current = START_WINDOW
    setStimulus(null)
    setTrials([])
  }, [])

  const start = () => {
    reset()
    sequence.current = buildSequence()
    setPhase('running')
    queueNext()
  }

  useEffect(() => {
    if (phase === 'running') stageRef.current?.focus({ preventScroll: true })
  }, [phase])

  useEffect(() => {
    // Timings mean nothing once the tab is hidden, so end the round.
    const onHide = () => {
      if (!document.hidden) return
      setPhase((p) => {
        if (p !== 'running') return p
        reset()
        return 'idle'
      })
    }
    document.addEventListener('visibilitychange', onHide)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      window.clearTimeout(timer.current)
    }
  }, [reset])

  const hits = trials.filter((t) => t.outcome === 'hit')
  const held = trials.filter((t) => t.outcome === 'held').length
  const average = hits.length
    ? Math.round(hits.reduce((sum, t) => sum + (t.rt ?? 0), 0) / hits.length)
    : null
  const finalWindow = trials.length ? trials[trials.length - 1].window : START_WINDOW

  return (
    <div className="hard-edge rounded-xl bg-surface overflow-hidden">
      <div className="h-64">
        {phase === 'idle' && (
          <div className="h-full flex flex-col items-center justify-center gap-7 px-6">
            <div className="flex items-end gap-12">
              <div className="flex flex-col items-center gap-3">
                <span className="w-16 h-16 rounded-full bg-pop border-2 border-edge" aria-hidden="true" />
                <span className="text-sm text-ink">Tap circles</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <span className="w-16 h-16 rounded-md border-2 border-edge" aria-hidden="true" />
                <span className="text-sm text-ink">Skip squares</span>
              </div>
            </div>
            <button
              type="button"
              onClick={start}
              className="hard-edge [--lift:3px] min-h-[44px] px-6 rounded-full bg-pop text-on-pop font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-edge"
            >
              Test your focus
            </button>
          </div>
        )}

        {phase === 'running' && (
          <button
            ref={stageRef}
            type="button"
            aria-label="Respond when a circle appears. Do nothing for squares."
            onPointerDown={() => settle(true)}
            onKeyDown={(e) => {
              if (e.key !== ' ' && e.key !== 'Enter') return
              e.preventDefault()
              if (!e.repeat) settle(true)
            }}
            className="relative w-full h-full flex items-center justify-center select-none touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-ink-subtle"
          >
            {stimulus === 'circle' && <span className="w-28 h-28 rounded-full bg-pop border-2 border-edge" />}
            {stimulus === 'square' && (
              <span className="w-28 h-28 rounded-lg border-2 border-edge" />
            )}
            {!stimulus && (
              <span className="text-lg text-ink-muted tabular-nums">
                {feedbackFor(trials[trials.length - 1])}
              </span>
            )}
          </button>
        )}

        {phase === 'done' && (
          <div className="h-full flex flex-col justify-center gap-5 px-6 sm:px-8" role="status">
            <div>
              <p className="font-heading font-bold text-4xl sm:text-5xl tracking-tight text-ink tabular-nums">
                {average === null ? 'No taps' : `${average} ms`}
              </p>
              <p className="mt-3 text-ink-muted leading-relaxed">
                {average === null ? '' : 'Your average reaction. '}
                You held back on {held} of {SQUARES} squares.{' '}
                {finalWindow < START_WINDOW
                  ? `The game cut your time per shape from ${START_WINDOW} to ${finalWindow} ms to keep up with you.`
                  : 'The game slowed down to give you more time.'}
              </p>
            </div>
            <button
              type="button"
              onClick={start}
              className="self-start hard-edge [--lift:3px] min-h-[44px] px-6 rounded-full bg-pop text-on-pop font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-edge"
            >
              Play again
            </button>
          </div>
        )}
      </div>

      {/* One column per shape: the outline is the time allowed, the fill is the reaction. */}
      <div className="border-t-2 border-edge px-5 sm:px-6 pt-5 pb-4">
        <div className="flex items-end gap-1 h-14" aria-hidden="true">
          {Array.from({ length: TRIALS }, (_, i) => {
            const t = trials[i]
            const allowed = t ? (t.window / CHART_MAX) * 100 : 6
            const fill = t?.rt ? Math.min(100, (t.rt / t.window) * 100) : 0
            const wrong = t?.outcome === 'miss' || t?.outcome === 'slip'
            return (
              <span
                key={i}
                className={`relative flex-1 rounded-sm overflow-hidden ${
                  wrong ? 'bg-rose-500/40' : t ? 'bg-pop' : 'bg-border-theme'
                }`}
                style={{ height: `${allowed}%` }}
              >
                <span
                  className={`absolute inset-x-0 bottom-0 ${wrong ? 'bg-rose-600' : 'bg-edge'}`}
                  style={{ height: `${fill}%` }}
                />
              </span>
            )
          })}
        </div>
        <p className="mt-3 text-sm text-ink-muted leading-relaxed">
          {phase === 'idle'
            ? 'It speeds up when you do well and eases off when you slip. Takes about 20 seconds.'
            : 'Bar height is the time you get. The filled part is your reaction.'}
        </p>
      </div>
    </div>
  )
}

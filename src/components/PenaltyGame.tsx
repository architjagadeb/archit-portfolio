import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { chooseDive, predict, SIDES, type Shot, type Side } from '../utils/keeper'

/**
 * Ten penalties against a keeper that learns the player's habits.
 * The keeper settles on a side before each shot, so it never reacts to the tap.
 */

const SHOTS = 10
const FLIGHT_MS = 380
const RESULT_MS = 950
const START_PAUSE_MS = 350

const NAMES = ['left', 'middle', 'right']
const LABELS = ['Left', 'Middle', 'Right']
const KEYS: Record<string, Side> = { ArrowLeft: 0, ArrowUp: 1, ArrowRight: 2 }

// Positions inside the 360 x 256 drawing.
const TARGETS = [
  { x: 78, y: 86 },
  { x: 180, y: 78 },
  { x: 282, y: 86 },
]
const DIVES = [
  'translate(122px, 110px) rotate(-60deg)',
  'translate(180px, 104px) rotate(0deg)',
  'translate(238px, 110px) rotate(60deg)',
]
const KEEPER_HOME = 'translate(180px, 110px) rotate(0deg)'
const BALL_HOME = 'translate(180px, 222px) scale(1)'

type Phase = 'idle' | 'running' | 'done'
type Plan = { chances: number[]; dive: Side }
type Kick = Shot & Plan

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

function planDive(history: Shot[]): Plan {
  const chances = predict(history)
  return { chances, dive: chooseDive(chances) }
}

/** One true sentence about how the player shot in this round. */
function describeHabit(kicks: Kick[]) {
  const totals = SIDES.map((side) => kicks.filter((k) => k.side === side).length)
  const most = Math.max(...totals)
  const favourite = `You went ${NAMES[totals.indexOf(most)]} ${count(most, 'time')}.`
  if (most >= 6) return favourite

  const pairs = kicks.slice(1).map((kick, i) => ({ before: kicks[i], kick }))
  const afterSaves = pairs.filter(({ before }) => before.saved)
  if (pairs.every(({ before, kick }) => before.side !== kick.side)) {
    return 'You never picked the same side twice in a row.'
  }
  if (afterSaves.length >= 2 && afterSaves.every(({ before, kick }) => before.side !== kick.side)) {
    return 'You switched sides after every save.'
  }
  return favourite
}

export default function PenaltyGame() {
  const [phase, setPhase] = useState<Phase>('idle')
  const [kicks, setKicks] = useState<Kick[]>([])
  /** The shot being played, from the tap until the ball is back on the spot. */
  const [current, setCurrent] = useState<Kick | null>(null)
  const [landed, setLanded] = useState(false)
  const [aim, setAim] = useState<Side | null>(null)

  const stageRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const busy = useRef(false)
  /** Every shot since the page loaded, so the keeper still knows the player next round. */
  const history = useRef<Shot[]>([])
  const plan = useRef<Plan | null>(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    if (phase === 'running') stageRef.current?.focus({ preventScroll: true })
  }, [phase])

  const start = () => {
    window.clearTimeout(timer.current)
    // A double click on the start button must not count as the first shot.
    busy.current = true
    timer.current = window.setTimeout(() => {
      busy.current = false
    }, START_PAUSE_MS)
    plan.current = planDive(history.current)
    setKicks([])
    setCurrent(null)
    setLanded(false)
    setAim(null)
    setPhase('running')
  }

  const shoot = (side: Side) => {
    if (busy.current || !plan.current) return
    busy.current = true

    const kick: Kick = { ...plan.current, side, saved: plan.current.dive === side }
    history.current.push({ side, saved: kick.saved })
    plan.current = planDive(history.current)
    const played = [...kicks, kick]
    setAim(null)
    setCurrent(kick)

    timer.current = window.setTimeout(() => {
      setLanded(true)
      setKicks(played)
      timer.current = window.setTimeout(() => {
        setCurrent(null)
        setLanded(false)
        busy.current = false
        if (played.length >= SHOTS) setPhase('done')
      }, RESULT_MS)
    }, FLIGHT_MS)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const side = KEYS[e.key]
    if (side === undefined) return
    e.preventDefault()
    if (!e.repeat) shoot(side)
  }

  const saves = kicks.filter((k) => k.saved).length
  const goals = kicks.length - saves
  const lastKick = kicks[kicks.length - 1]
  const target = current && TARGETS[current.side]

  return (
    <div className="hard-edge rounded-xl bg-surface overflow-hidden">
      <div className="relative h-64">
        {phase !== 'done' && (
          <svg viewBox="0 0 360 256" className="absolute inset-0 w-full h-full" aria-hidden="true">
            {/* Net, ground and goal frame */}
            <g stroke="var(--rule)" strokeWidth="1">
              {Array.from({ length: 14 }, (_, i) => (
                <path key={`v${i}`} d={`M${50 + i * 20} 34V150`} />
              ))}
              {Array.from({ length: 5 }, (_, i) => (
                <path key={`h${i}`} d={`M30 ${53 + i * 19}H330`} />
              ))}
            </g>
            <path d="M8 150H352" stroke="var(--edge)" strokeWidth="2" strokeLinecap="round" />
            <path
              d="M30 150V34H330V150"
              fill="none"
              stroke="var(--edge)"
              strokeWidth="5"
              strokeLinejoin="round"
            />

            {/* Keeper, drawn around its waist so a dive turns it from there */}
            <g
              className="transition-transform duration-[380ms] ease-out motion-reduce:transition-none"
              style={{ transform: current ? DIVES[current.dive] : KEEPER_HOME }}
              stroke="var(--edge)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M-7 14V38M7 14V38" strokeWidth="7" />
              <path d="M-13 -16L-19 -42M13 -16L19 -42" strokeWidth="7" />
              <circle cx="-19" cy="-44" r="6" fill="var(--surface)" />
              <circle cx="19" cy="-44" r="6" fill="var(--surface)" />
              <rect x="-15" y="-21" width="30" height="38" rx="8" fill="var(--pop)" />
              <circle cy="-33" r="10" fill="var(--surface)" />
            </g>

            {phase === 'running' && (
              <>
                {!current &&
                  SIDES.map((side) => (
                    <circle
                      key={side}
                      cx={TARGETS[side].x}
                      cy={TARGETS[side].y}
                      r="24"
                      fill={aim === side ? 'var(--pop)' : 'none'}
                      fillOpacity="0.55"
                      stroke="var(--edge)"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                    />
                  ))}
                <g
                  className={
                    current
                      ? 'transition-transform duration-[380ms] ease-out motion-reduce:transition-none'
                      : ''
                  }
                  style={{
                    transform: target
                      ? `translate(${target.x}px, ${target.y}px) scale(0.75)`
                      : BALL_HOME,
                  }}
                >
                  <circle r="15" fill="#fff" stroke="#161616" strokeWidth="2.5" />
                  <path d="M0 -6.5L6.2 -2L3.8 5.3H-3.8L-6.2 -2Z" fill="#161616" />
                  <path
                    d="M0 -6.5V-14M6.2 -2L13 -5M3.8 5.3L8 11.5M-3.8 5.3L-8 11.5M-6.2 -2L-13 -5"
                    stroke="#161616"
                    strokeWidth="2"
                  />
                </g>
              </>
            )}
          </svg>
        )}

        {phase === 'idle' && (
          <button
            type="button"
            onClick={start}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap"
          >
            <span className="hard-edge [--lift:3px] inline-flex items-center min-h-[44px] px-6 rounded-full bg-pop text-on-pop font-medium">
              Take a penalty
            </span>
          </button>
        )}

        {phase === 'running' && (
          <>
            <p
              className="absolute inset-x-0 top-[166px] text-center font-heading font-bold text-2xl tracking-tight text-ink pointer-events-none"
              role="status"
            >
              {landed && current && (current.saved ? 'Saved!' : 'Goal!')}
            </p>
            <div
              ref={stageRef}
              role="group"
              tabIndex={-1}
              aria-label="Choose where to shoot. The left, up and right arrow keys work too."
              onKeyDown={onKeyDown}
              className="absolute inset-0 w-full max-w-[360px] mx-auto grid grid-cols-3 outline-none"
            >
              {SIDES.map((side) => (
                <button
                  key={side}
                  type="button"
                  aria-label={`Shoot ${NAMES[side]}`}
                  onClick={() => shoot(side)}
                  onPointerEnter={() => setAim(side)}
                  onPointerLeave={() => setAim(null)}
                  onFocus={() => setAim(side)}
                  onBlur={() => setAim(null)}
                  className="h-full rounded-lg select-none touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ink-subtle"
                />
              ))}
            </div>
          </>
        )}

        {phase === 'done' && (
          <div className="h-full flex flex-col justify-center gap-5 px-6 sm:px-8" role="status">
            <div>
              <p className="font-heading font-bold text-4xl sm:text-5xl tracking-tight text-ink">
                {goals === 0 ? 'No goals' : count(goals, 'goal')}
              </p>
              <p className="mt-3 text-ink-muted leading-relaxed">
                The keeper guessed {saves} of your {SHOTS} shots. Random guessing gets about 3.{' '}
                {describeHabit(kicks)}
              </p>
            </div>
            <button
              type="button"
              onClick={start}
              className="self-start hard-edge [--lift:3px] min-h-[44px] px-6 rounded-full bg-pop text-on-pop font-medium"
            >
              Play again
            </button>
          </div>
        )}
      </div>

      <div className="border-t-2 border-edge px-5 sm:px-6 pt-4 pb-4">
        {/* One mark per penalty: a yellow dot for a goal, a cross for a save. */}
        <div className="flex justify-between" aria-hidden="true">
          {Array.from({ length: SHOTS }, (_, i) => {
            const kick = kicks[i]
            return (
              <span
                key={i}
                className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center text-xs font-bold leading-none ${
                  !kick
                    ? 'border-border-theme'
                    : kick.saved
                      ? 'border-edge text-ink'
                      : 'border-edge bg-pop'
                }`}
              >
                {kick?.saved && '×'}
              </span>
            )
          })}
        </div>

        <dl className="mt-4 grid grid-cols-3 gap-3 text-xs min-[360px]:text-sm text-ink-muted">
          {SIDES.map((side) => {
            const percent = lastKick ? Math.round(lastKick.chances[side] * 100) : null
            return (
              <div key={side}>
                <div className="flex justify-between">
                  <dt>{LABELS[side]}</dt>
                  <dd className="tabular-nums text-ink">{percent === null ? '–' : `${percent}%`}</dd>
                </div>
                <div className="mt-1 h-2 rounded-full bg-border-theme overflow-hidden" aria-hidden="true">
                  <div
                    className="h-full rounded-full bg-edge transition-[width] duration-300 motion-reduce:transition-none"
                    style={{ width: `${percent ?? 0}%` }}
                  />
                </div>
              </div>
            )
          })}
        </dl>

        <p className="mt-3 min-h-[2.875rem] text-sm text-ink-muted leading-relaxed">
          {phase === 'done'
            ? 'Play again and the keeper will remember how you shoot.'
            : phase === 'idle'
              ? 'It starts by guessing, then learns where you like to shoot.'
              : lastKick
                ? 'Where the keeper expected your last shot to go.'
                : 'Tap left, middle or right, or use the arrow keys.'}
        </p>
      </div>
    </div>
  )
}

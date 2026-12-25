/** 0 is left, 1 is the middle, 2 is right, as the player sees the goal. */
export type Side = 0 | 1 | 2
export type Shot = { side: Side; saved: boolean }

export const SIDES: Side[] = [0, 1, 2]

const PRIOR = 0.3
const FADE = 0.88 // Each shot counts a little less than the one after it.
const HABIT = 0.5
const AFTER_SIDE = 1.2
const AFTER_RESULT = 0.8

/**
 * How likely the next shot is to go to each side, judged from the shots so far.
 * It looks at three habits: the sides picked most, what usually follows the last
 * side, and how the player moves after a goal or a save.
 */
export function predict(shots: Shot[]): number[] {
  const scores = [PRIOR, PRIOR, PRIOR]
  const last = shots[shots.length - 1]

  shots.forEach((shot, i) => {
    const weight = FADE ** (shots.length - 1 - i)
    scores[shot.side] += HABIT * weight

    const before = shots[i - 1]
    if (!before) return
    if (before.side === last.side) scores[shot.side] += AFTER_SIDE * weight
    if (before.saved === last.saved) {
      const move = shot.side - before.side + 3
      scores[(last.side + move) % 3] += AFTER_RESULT * weight
    }
  })

  const total = scores.reduce((sum, score) => sum + score, 0)
  return scores.map((score) => score / total)
}

/** The keeper goes to the likeliest side, and picks at random between equals. */
export function chooseDive(chances: number[]): Side {
  const best = Math.max(...chances)
  const options = SIDES.filter((side) => best - chances[side] < 1e-9)
  return options[Math.floor(Math.random() * options.length)]
}

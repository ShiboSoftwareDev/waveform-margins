/** Earliest time not before `limitSeconds` in ascending `timesSeconds`, or `Infinity`. */
export function getFirstAtOrAfter({
  timesSeconds,
  limitSeconds,
}: {
  timesSeconds: number[]
  limitSeconds: number
}): number {
  for (const timeSeconds of timesSeconds) {
    if (timeSeconds >= limitSeconds) return timeSeconds
  }
  return Number.POSITIVE_INFINITY
}

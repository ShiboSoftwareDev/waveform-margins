/** Latest time not after `limitSeconds` in ascending `timesSeconds`, or `-Infinity`. */
export function getLastAtOrBefore({
  timesSeconds,
  limitSeconds,
}: {
  timesSeconds: number[]
  limitSeconds: number
}): number {
  let found = Number.NEGATIVE_INFINITY
  for (const timeSeconds of timesSeconds) {
    if (timeSeconds > limitSeconds) break
    found = timeSeconds
  }
  return found
}

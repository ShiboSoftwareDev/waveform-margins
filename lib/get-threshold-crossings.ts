import type { ThresholdCrossing } from "./types/threshold-crossing"
import type { Waveform } from "./types/waveform"

/** Every time the waveform crosses `thresholdVolts`, after `ignoreBeforeSeconds` when given. */
export function getThresholdCrossings({
  waveform,
  thresholdVolts,
  ignoreBeforeSeconds = Number.NEGATIVE_INFINITY,
}: {
  waveform: Waveform
  thresholdVolts: number
  ignoreBeforeSeconds?: number
}): ThresholdCrossing[] {
  const { timestampsSeconds, voltageLevels } = waveform
  const crossings: ThresholdCrossing[] = []
  for (let i = 1; i < voltageLevels.length; i++) {
    const previousOffset = voltageLevels[i - 1]! - thresholdVolts
    const offset = voltageLevels[i]! - thresholdVolts
    const isRising = previousOffset < 0 && offset >= 0
    const isFalling = previousOffset > 0 && offset <= 0
    if (!isRising && !isFalling) continue
    const startSeconds = timestampsSeconds[i - 1]!
    const timeSeconds =
      startSeconds +
      (previousOffset / (previousOffset - offset)) *
        (timestampsSeconds[i]! - startSeconds)
    if (timeSeconds >= ignoreBeforeSeconds)
      crossings.push({ timeSeconds, isRising })
  }
  return crossings
}

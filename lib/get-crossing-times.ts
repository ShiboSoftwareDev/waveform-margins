import { getThresholdCrossings } from "./get-threshold-crossings"
import type { Waveform } from "./types/waveform"

/** Times the waveform crosses `thresholdVolts` in one direction, ascending. */
export function getCrossingTimes({
  waveform,
  thresholdVolts,
  isRising,
}: {
  waveform: Waveform
  thresholdVolts: number
  isRising: boolean
}): number[] {
  return getThresholdCrossings({ waveform, thresholdVolts })
    .filter((crossing) => crossing.isRising === isRising)
    .map((crossing) => crossing.timeSeconds)
}

import { getSampleMargin } from "./get-sample-margin"
import { getVoltageAtTime } from "./get-voltage-at-time"
import type { InputThresholds } from "./types/input-thresholds"
import type { Waveform } from "./types/waveform"

/**
 * Worst distance, in volts, beyond the input thresholds at the sample times.
 * A sample above the thresholds' midpoint is measured against `inputHighVolts`,
 * one below against `inputLowVolts`. Negative means a sample fell inside the
 * thresholds.
 */
export function getEyeHeightMargin({
  dataWaveform,
  sampleTimesSeconds,
  thresholds,
}: {
  dataWaveform: Waveform
  sampleTimesSeconds: number[]
  thresholds: InputThresholds
}): number {
  if (sampleTimesSeconds.length === 0)
    throw new Error("Eye height needs at least one sample time.")
  const marginsVolts = sampleTimesSeconds.map((timeSeconds) =>
    getSampleMargin({
      sampledVolts: getVoltageAtTime({ waveform: dataWaveform, timeSeconds }),
      thresholds,
    }),
  )
  return Math.min(...marginsVolts)
}

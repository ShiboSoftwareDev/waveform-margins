import { getVoltageAtTime } from "./get-voltage-at-time"
import type { InputThresholds, Waveform } from "./types"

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
  const midpointVolts =
    (thresholds.inputHighVolts + thresholds.inputLowVolts) / 2
  let worstMarginVolts = Number.POSITIVE_INFINITY
  for (const timeSeconds of sampleTimesSeconds) {
    const sampledVolts = getVoltageAtTime({
      waveform: dataWaveform,
      timeSeconds,
    })
    const marginVolts =
      sampledVolts >= midpointVolts
        ? sampledVolts - thresholds.inputHighVolts
        : thresholds.inputLowVolts - sampledVolts
    worstMarginVolts = Math.min(worstMarginVolts, marginVolts)
  }
  return worstMarginVolts
}

import type { InputThresholds } from "./types/input-thresholds"

/**
 * Distance, in volts, of one sample beyond the threshold on its side of the
 * thresholds' midpoint. Negative means the sample is inside the thresholds.
 */
export function getSampleMargin({
  sampledVolts,
  thresholds,
}: {
  sampledVolts: number
  thresholds: InputThresholds
}): number {
  const midpointVolts =
    (thresholds.inputHighVolts + thresholds.inputLowVolts) / 2
  if (sampledVolts >= midpointVolts)
    return sampledVolts - thresholds.inputHighVolts
  return thresholds.inputLowVolts - sampledVolts
}

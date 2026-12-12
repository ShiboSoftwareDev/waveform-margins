import { getVoltageAtTime } from "./get-voltage-at-time"
import type { Waveform } from "./types"

/** Lowest and highest crossing voltage relative to `midpointVolts`. */
export interface DifferentialCrossingOffsets {
  minimumOffsetVolts: number
  maximumOffsetVolts: number
}

/**
 * Where a differential pair crosses: the average of both legs at each crossing
 * time, minus `midpointVolts` (usually half the supply).
 */
export function getDifferentialCrossingOffsets({
  positiveWaveform,
  negativeWaveform,
  crossingTimesSeconds,
  midpointVolts,
}: {
  positiveWaveform: Waveform
  negativeWaveform: Waveform
  crossingTimesSeconds: number[]
  midpointVolts: number
}): DifferentialCrossingOffsets {
  if (crossingTimesSeconds.length === 0)
    throw new Error("Crossing offsets need at least one crossing time.")
  const offsetsVolts = crossingTimesSeconds.map(
    (timeSeconds) =>
      (getVoltageAtTime({ waveform: positiveWaveform, timeSeconds }) +
        getVoltageAtTime({ waveform: negativeWaveform, timeSeconds })) /
        2 -
      midpointVolts,
  )
  return {
    minimumOffsetVolts: Math.min(...offsetsVolts),
    maximumOffsetVolts: Math.max(...offsetsVolts),
  }
}

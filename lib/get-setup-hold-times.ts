import { getThresholdCrossings } from "./get-threshold-crossings"
import { getVoltageAtTime } from "./get-voltage-at-time"
import type { InputThresholds, Waveform } from "./types"

/** Shortest setup and hold times across every sample; `Infinity` when the data never switches near one. */
export interface SetupHoldTimes {
  worstSetupSeconds: number
  worstHoldSeconds: number
}

/**
 * Setup is the time from the data entering its setup threshold (rising
 * through `setupThresholds.inputHighVolts`, or falling through
 * `inputLowVolts`) to the sample time. Hold is the time from the sample to the
 * data leaving its hold threshold. Only transitions within one unit interval
 * of a sample count, so a bit that holds its level since the previous sample
 * sets no setup time.
 */
export function getSetupHoldTimes({
  dataWaveform,
  sampleTimesSeconds,
  unitIntervalSeconds,
  setupThresholds,
  holdThresholds,
}: {
  dataWaveform: Waveform
  sampleTimesSeconds: number[]
  unitIntervalSeconds: number
  setupThresholds: InputThresholds
  holdThresholds: InputThresholds
}): SetupHoldTimes {
  const enterHighTimes = getRisingTimes({
    dataWaveform,
    thresholdVolts: setupThresholds.inputHighVolts,
  })
  const enterLowTimes = getFallingTimes({
    dataWaveform,
    thresholdVolts: setupThresholds.inputLowVolts,
  })
  const leaveHighTimes = getFallingTimes({
    dataWaveform,
    thresholdVolts: holdThresholds.inputHighVolts,
  })
  const leaveLowTimes = getRisingTimes({
    dataWaveform,
    thresholdVolts: holdThresholds.inputLowVolts,
  })
  const midpointVolts =
    (setupThresholds.inputHighVolts + setupThresholds.inputLowVolts) / 2
  let worstSetupSeconds = Number.POSITIVE_INFINITY
  let worstHoldSeconds = Number.POSITIVE_INFINITY
  for (const sampleSeconds of sampleTimesSeconds) {
    const isHigh =
      getVoltageAtTime({ waveform: dataWaveform, timeSeconds: sampleSeconds }) >
      midpointVolts
    const enterSeconds = getLastAtOrBefore({
      timesSeconds: isHigh ? enterHighTimes : enterLowTimes,
      limitSeconds: sampleSeconds,
    })
    const setupSeconds = sampleSeconds - enterSeconds
    if (setupSeconds < unitIntervalSeconds)
      worstSetupSeconds = Math.min(worstSetupSeconds, setupSeconds)
    const leaveSeconds = getFirstAtOrAfter({
      timesSeconds: isHigh ? leaveHighTimes : leaveLowTimes,
      limitSeconds: sampleSeconds,
    })
    const holdSeconds = leaveSeconds - sampleSeconds
    if (holdSeconds < unitIntervalSeconds)
      worstHoldSeconds = Math.min(worstHoldSeconds, holdSeconds)
  }
  return { worstSetupSeconds, worstHoldSeconds }
}

function getRisingTimes({
  dataWaveform,
  thresholdVolts,
}: {
  dataWaveform: Waveform
  thresholdVolts: number
}): number[] {
  return getThresholdCrossings({ waveform: dataWaveform, thresholdVolts })
    .filter((crossing) => crossing.isRising)
    .map((crossing) => crossing.timeSeconds)
}

function getFallingTimes({
  dataWaveform,
  thresholdVolts,
}: {
  dataWaveform: Waveform
  thresholdVolts: number
}): number[] {
  return getThresholdCrossings({ waveform: dataWaveform, thresholdVolts })
    .filter((crossing) => !crossing.isRising)
    .map((crossing) => crossing.timeSeconds)
}

/** Latest time not after `limitSeconds` in ascending `timesSeconds`, or `-Infinity`. */
function getLastAtOrBefore({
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

/** Earliest time not before `limitSeconds` in ascending `timesSeconds`, or `Infinity`. */
function getFirstAtOrAfter({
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

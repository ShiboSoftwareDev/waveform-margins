import { getCrossingTimes } from "./get-crossing-times"
import { getFirstAtOrAfter } from "./get-first-at-or-after"
import { getLastAtOrBefore } from "./get-last-at-or-before"
import { getVoltageAtTime } from "./get-voltage-at-time"
import type { InputThresholds } from "./types/input-thresholds"
import type { LevelEdges } from "./types/level-edges"
import type { SetupHoldTimes } from "./types/setup-hold-times"
import type { Waveform } from "./types/waveform"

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
  const high: LevelEdges = {
    enterTimesSeconds: getCrossingTimes({
      waveform: dataWaveform,
      thresholdVolts: setupThresholds.inputHighVolts,
      isRising: true,
    }),
    leaveTimesSeconds: getCrossingTimes({
      waveform: dataWaveform,
      thresholdVolts: holdThresholds.inputHighVolts,
      isRising: false,
    }),
  }
  const low: LevelEdges = {
    enterTimesSeconds: getCrossingTimes({
      waveform: dataWaveform,
      thresholdVolts: setupThresholds.inputLowVolts,
      isRising: false,
    }),
    leaveTimesSeconds: getCrossingTimes({
      waveform: dataWaveform,
      thresholdVolts: holdThresholds.inputLowVolts,
      isRising: true,
    }),
  }
  const midpointVolts =
    (setupThresholds.inputHighVolts + setupThresholds.inputLowVolts) / 2
  let worstSetupSeconds = Number.POSITIVE_INFINITY
  let worstHoldSeconds = Number.POSITIVE_INFINITY
  for (const sampleSeconds of sampleTimesSeconds) {
    const sampledVolts = getVoltageAtTime({
      waveform: dataWaveform,
      timeSeconds: sampleSeconds,
    })
    let edges = low
    if (sampledVolts > midpointVolts) edges = high
    const setupSeconds =
      sampleSeconds -
      getLastAtOrBefore({
        timesSeconds: edges.enterTimesSeconds,
        limitSeconds: sampleSeconds,
      })
    if (setupSeconds < unitIntervalSeconds)
      worstSetupSeconds = Math.min(worstSetupSeconds, setupSeconds)
    const holdSeconds =
      getFirstAtOrAfter({
        timesSeconds: edges.leaveTimesSeconds,
        limitSeconds: sampleSeconds,
      }) - sampleSeconds
    if (holdSeconds < unitIntervalSeconds)
      worstHoldSeconds = Math.min(worstHoldSeconds, holdSeconds)
  }
  return { worstSetupSeconds, worstHoldSeconds }
}

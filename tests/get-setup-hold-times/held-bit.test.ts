import { expect, test } from "bun:test"
import { getDdr3Limits, getSetupHoldTimes } from "../../lib"
import { getPiecewiseLinearWaveform } from "../fixtures/get-piecewise-linear-waveform"

const { setupThresholds, holdThresholds } = getDdr3Limits({
  bitRateBps: 1066e6,
})

test("a bit that holds its level since the previous sample sets no setup time", () => {
  const dataWaveform = getPiecewiseLinearWaveform({
    corners: [
      [0, 0],
      [0.1e-9, 1.5],
      [10e-9, 1.5],
    ],
    stepSeconds: 1e-12,
  })
  const times = getSetupHoldTimes({
    dataWaveform,
    sampleTimesSeconds: [5e-9],
    unitIntervalSeconds: 1e-9,
    setupThresholds,
    holdThresholds,
  })
  expect(times.worstSetupSeconds).toBe(Number.POSITIVE_INFINITY)
  expect(times.worstHoldSeconds).toBe(Number.POSITIVE_INFINITY)
})

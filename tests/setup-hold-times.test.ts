import { expect, test } from "bun:test"
import { getDdr3Limits, getSetupHoldTimes } from "../lib"
import { getPiecewiseLinearWaveform } from "./fixtures"

const { setupThresholds, holdThresholds } = getDdr3Limits({
  bitRateBps: 1066e6,
})

test("setup and hold are measured from the threshold crossings around the sample", () => {
  // 0 V to 1.5 V in 1 ns (1.5 V/ns): enters 0.925 V at 0.6167 ns, leaves 0.85 V at 4.4333 ns.
  const dataWaveform = getPiecewiseLinearWaveform({
    corners: [
      [0, 0],
      [1e-9, 1.5],
      [3.5e-9, 1.5],
      [4.5e-9, 0],
      [6e-9, 0],
    ],
    stepSeconds: 1e-12,
  })
  const times = getSetupHoldTimes({
    dataWaveform,
    sampleTimesSeconds: [2e-9],
    unitIntervalSeconds: 3e-9,
    setupThresholds,
    holdThresholds,
  })
  expect(times.worstSetupSeconds).toBeCloseTo(2e-9 - 0.925e-9 / 1.5, 14)
  expect(times.worstHoldSeconds).toBeCloseTo(3.5e-9 + 0.65e-9 / 1.5 - 2e-9, 14)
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

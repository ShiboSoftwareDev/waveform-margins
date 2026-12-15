import { expect, test } from "bun:test"
import { getThresholdCrossings } from "../../lib"
import { getPiecewiseLinearWaveform } from "../fixtures/get-piecewise-linear-waveform"

test("crossings are interpolated between samples and skip the start-up window", () => {
  const waveform = getPiecewiseLinearWaveform({
    corners: [
      [0, 0],
      [1e-9, 1],
      [2e-9, 1],
      [3e-9, 0],
      [4e-9, 0],
      [5e-9, 1],
    ],
    stepSeconds: 0.3e-9,
  })
  const crossings = getThresholdCrossings({ waveform, thresholdVolts: 0.5 })
  expect(crossings.map((crossing) => crossing.isRising)).toEqual([
    true,
    false,
    true,
  ])
  expect(crossings[0]!.timeSeconds).toBeCloseTo(0.5e-9, 15)
  expect(crossings[1]!.timeSeconds).toBeCloseTo(2.5e-9, 15)
  const afterStartUp = getThresholdCrossings({
    waveform,
    thresholdVolts: 0.5,
    ignoreBeforeSeconds: 1e-9,
  })
  expect(afterStartUp.map((crossing) => crossing.isRising)).toEqual([
    false,
    true,
  ])
})

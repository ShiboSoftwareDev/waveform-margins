import { expect, test } from "bun:test"
import { getEyeHeightMargin } from "../../lib"
import { getPiecewiseLinearWaveform } from "../fixtures/get-piecewise-linear-waveform"

const thresholds = { inputHighVolts: 0.925, inputLowVolts: 0.575 }

test("a sample inside the thresholds gives a negative margin", () => {
  const dataWaveform = getPiecewiseLinearWaveform({
    corners: [
      [0, 0.8],
      [1e-9, 0.8],
    ],
    stepSeconds: 0.1e-9,
  })
  const marginVolts = getEyeHeightMargin({
    dataWaveform,
    sampleTimesSeconds: [0.5e-9],
    thresholds,
  })
  expect(marginVolts).toBeCloseTo(-0.125, 9)
})

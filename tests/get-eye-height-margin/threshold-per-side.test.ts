import { expect, test } from "bun:test"
import { getEyeHeightMargin } from "../../lib"
import { getPiecewiseLinearWaveform } from "../fixtures/get-piecewise-linear-waveform"

const thresholds = { inputHighVolts: 0.925, inputLowVolts: 0.575 }

test("each sample is measured against the threshold on its own side", () => {
  const dataWaveform = getPiecewiseLinearWaveform({
    corners: [
      [0, 1.2],
      [1e-9, 1.2],
      [1.1e-9, 0.4],
      [2e-9, 0.4],
    ],
    stepSeconds: 0.01e-9,
  })
  const marginVolts = getEyeHeightMargin({
    dataWaveform,
    sampleTimesSeconds: [0.5e-9, 1.5e-9],
    thresholds,
  })
  expect(marginVolts).toBeCloseTo(0.175, 9)
})

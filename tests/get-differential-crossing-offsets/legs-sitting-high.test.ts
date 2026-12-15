import { expect, test } from "bun:test"
import {
  getDifferentialCrossingOffsets,
  getDifferentialWaveform,
  getThresholdCrossings,
} from "../../lib"
import { getPiecewiseLinearWaveform } from "../fixtures/get-piecewise-linear-waveform"

test("a pair whose legs sit 50 mV high crosses 50 mV above the midpoint", () => {
  const positiveWaveform = getPiecewiseLinearWaveform({
    corners: [
      [0, 0.3],
      [1e-9, 1.3],
      [2e-9, 0.3],
    ],
    stepSeconds: 1e-12,
  })
  const negativeWaveform = getPiecewiseLinearWaveform({
    corners: [
      [0, 1.3],
      [1e-9, 0.3],
      [2e-9, 1.3],
    ],
    stepSeconds: 1e-12,
  })
  const differentialWaveform = getDifferentialWaveform({
    positiveWaveform,
    negativeWaveform,
  })
  const crossingTimesSeconds = getThresholdCrossings({
    waveform: differentialWaveform,
    thresholdVolts: 0,
  }).map((crossing) => crossing.timeSeconds)
  expect(crossingTimesSeconds).toHaveLength(2)
  const offsets = getDifferentialCrossingOffsets({
    positiveWaveform,
    negativeWaveform,
    crossingTimesSeconds,
    midpointVolts: 0.75,
  })
  expect(offsets.minimumOffsetVolts).toBeCloseTo(0.05, 9)
  expect(offsets.maximumOffsetVolts).toBeCloseTo(0.05, 9)
})

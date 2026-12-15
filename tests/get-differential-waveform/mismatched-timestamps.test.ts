import { expect, test } from "bun:test"
import { getDifferentialWaveform } from "../../lib"

test("legs with the same sample count but different timestamps are rejected", () => {
  const positiveWaveform = {
    timestampsSeconds: [0, 1e-9],
    voltageLevels: [0, 1],
  }
  const negativeWaveform = {
    timestampsSeconds: [0, 2e-9],
    voltageLevels: [1, 0],
  }
  expect(() =>
    getDifferentialWaveform({ positiveWaveform, negativeWaveform }),
  ).toThrow("Differential legs must share timestamps.")
})

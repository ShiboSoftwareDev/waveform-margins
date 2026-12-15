import { expect, test } from "bun:test"
import { getDdr3Limits } from "../../lib"

test("thresholds follow half of the supply at a supply corner", () => {
  const limits = getDdr3Limits({ bitRateBps: 1066e6, ioSupplyVolts: 1.575 })
  expect(limits.referenceVolts).toBeCloseTo(0.7875, 9)
  expect(limits.setupThresholds.inputHighVolts).toBeCloseTo(0.9625, 9)
  expect(limits.holdThresholds.inputLowVolts).toBeCloseTo(0.6875, 9)
})

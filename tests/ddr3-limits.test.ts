import { expect, test } from "bun:test"
import { getDdr3Limits } from "../lib"

test("read hold budget is half a clock minus tQH", () => {
  const limits = getDdr3Limits({ bitRateBps: 1066e6 })
  expect(limits.readHoldSeconds * 1e12).toBeCloseTo(225, 0)
  expect(limits.unitIntervalSeconds * 1e12).toBeCloseTo(938, 0)
})

test("thresholds follow half of the supply at a supply corner", () => {
  const limits = getDdr3Limits({ bitRateBps: 1066e6, ioSupplyVolts: 1.575 })
  expect(limits.referenceVolts).toBeCloseTo(0.7875, 9)
  expect(limits.setupThresholds.inputHighVolts).toBeCloseTo(0.9625, 9)
  expect(limits.holdThresholds.inputLowVolts).toBeCloseTo(0.6875, 9)
})

test("an unsupported speed bin names the supported ones", () => {
  expect(() => getDdr3Limits({ bitRateBps: 1600e6 })).toThrow(
    "No DDR3 limits for 1600 Mbps; supported: 1066 Mbps.",
  )
})

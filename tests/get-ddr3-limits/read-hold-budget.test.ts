import { expect, test } from "bun:test"
import { getDdr3Limits } from "../../lib"

test("read hold budget is half a clock minus tQH", () => {
  const limits = getDdr3Limits({ bitRateBps: 1066e6 })
  expect(limits.readHoldSeconds * 1e12).toBeCloseTo(225, 0)
  expect(limits.unitIntervalSeconds * 1e12).toBeCloseTo(938, 0)
})

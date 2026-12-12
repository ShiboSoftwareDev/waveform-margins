import { expect, test } from "bun:test"
import { DDR3_1066_LIMITS } from "../lib"

test("read hold budget is half a clock minus tQH", () => {
  expect(DDR3_1066_LIMITS.readHoldSeconds * 1e12).toBeCloseTo(225, 0)
  expect(DDR3_1066_LIMITS.unitIntervalSeconds * 1e12).toBeCloseTo(938, 0)
})

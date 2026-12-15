import { expect, test } from "bun:test"
import { getDdr3Limits } from "../../lib"

test("an unsupported speed bin names the supported ones", () => {
  expect(() => getDdr3Limits({ bitRateBps: 1600e6 })).toThrow(
    "No DDR3 limits for 1600 Mbps; supported: 1066 Mbps.",
  )
})

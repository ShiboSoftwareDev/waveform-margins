import type { Ddr3SpeedBinTiming } from "./ddr3-speed-bin-timing"

/** JESD79-3F tDS(base) at AC175, tDH(base) at DC100 and tDQSQ for each supported data rate. */
export const DDR3_SPEED_BIN_TIMINGS: readonly Ddr3SpeedBinTiming[] = [
  {
    bitRateBps: 1066e6,
    writeSetupSeconds: 25e-12,
    writeHoldSeconds: 100e-12,
    strobeToDataSkewSeconds: 150e-12,
  },
]

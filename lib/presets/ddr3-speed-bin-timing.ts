/** Speed-bin timing from JESD79-3F for one DDR3 data rate, in seconds. */
export interface Ddr3SpeedBinTiming {
  bitRateBps: number
  writeSetupSeconds: number
  writeHoldSeconds: number
  strobeToDataSkewSeconds: number
}

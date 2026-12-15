import type { InputThresholds } from "./input-thresholds"

/** Limits a strobed memory link must meet, in the units of each name. */
export interface MemoryLinkLimits {
  bitRateBps: number
  unitIntervalSeconds: number
  /** Half the I/O supply; data thresholds and strobe crossings are measured from it. */
  referenceVolts: number
  /** AC thresholds a bit must reach before the strobe. */
  setupThresholds: InputThresholds
  /** DC thresholds a bit must stay beyond after the strobe. */
  holdThresholds: InputThresholds
  /** DRAM input setup and hold, from the strobe crossing at the DRAM's balls. */
  writeSetupSeconds: number
  writeHoldSeconds: number
  /**
   * Setup and hold the DRAM's own output timing uses up on a read: tDQSQ, and
   * half a clock minus tQH. The controller's input requirement comes on top.
   */
  readSetupSeconds: number
  readHoldSeconds: number
  /** Largest allowed strobe crossing offset from `referenceVolts`, either way. */
  strobeCrossingOffsetVolts: number
}

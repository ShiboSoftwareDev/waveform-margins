import type { InputThresholds } from "../types"

/** Limits a DDR3 link at one speed must meet, in the units of each name. */
export interface MemoryLinkLimits {
  bitRateBps: number
  unitIntervalSeconds: number
  /** Half of the 1.5 V I/O supply; data thresholds and strobe crossings are measured from it. */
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

const BIT_RATE_BPS = 1066e6
const CLOCK_PERIOD_SECONDS = 2 / BIT_RATE_BPS
const REFERENCE_VOLTS = 0.75

/**
 * DDR3-1066 limits from JESD79-3F: tDS(base) at AC175 and tDH(base) at DC100
 * for 1 V/ns data and 2 V/ns strobe slew (no slew derating), tDQSQ 150 ps,
 * tQH 0.38 tCK, and VIX(DQS) ±150 mV.
 */
export const DDR3_1066_LIMITS: MemoryLinkLimits = {
  bitRateBps: BIT_RATE_BPS,
  unitIntervalSeconds: 1 / BIT_RATE_BPS,
  referenceVolts: REFERENCE_VOLTS,
  setupThresholds: {
    inputHighVolts: REFERENCE_VOLTS + 0.175,
    inputLowVolts: REFERENCE_VOLTS - 0.175,
  },
  holdThresholds: {
    inputHighVolts: REFERENCE_VOLTS + 0.1,
    inputLowVolts: REFERENCE_VOLTS - 0.1,
  },
  writeSetupSeconds: 25e-12,
  writeHoldSeconds: 100e-12,
  readSetupSeconds: 150e-12,
  readHoldSeconds: CLOCK_PERIOD_SECONDS / 2 - 0.38 * CLOCK_PERIOD_SECONDS,
  strobeCrossingOffsetVolts: 0.15,
}

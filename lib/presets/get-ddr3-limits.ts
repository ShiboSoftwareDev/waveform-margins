import type { InputThresholds } from "../types"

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

/** Speed-bin timing from JESD79-3F, in seconds. */
interface Ddr3SpeedBinTiming {
  writeSetupSeconds: number
  writeHoldSeconds: number
  strobeToDataSkewSeconds: number
}

const DDR3_SPEED_BIN_TIMING_BY_BIT_RATE_BPS = new Map<
  number,
  Ddr3SpeedBinTiming
>([
  [
    1066e6,
    {
      writeSetupSeconds: 25e-12,
      writeHoldSeconds: 100e-12,
      strobeToDataSkewSeconds: 150e-12,
    },
  ],
])

/** tQH, the shortest data valid time after the strobe, as a fraction of the clock period. */
const DATA_HOLD_FROM_STROBE_CLOCK_FRACTION = 0.38

/**
 * DDR3 limits from JESD79-3F: tDS(base) at AC175 and tDH(base) at DC100 for
 * 1 V/ns data and 2 V/ns strobe slew (no slew derating), tDQSQ, tQH 0.38 tCK,
 * and VIX(DQS) ±150 mV. Thresholds and the strobe crossing are measured from
 * half of `ioSupplyVolts`, so a supply corner moves them too. Only 1066 Mbps
 * is supported so far.
 */
export function getDdr3Limits({
  bitRateBps,
  ioSupplyVolts = 1.5,
}: {
  bitRateBps: number
  ioSupplyVolts?: number
}): MemoryLinkLimits {
  const timing = DDR3_SPEED_BIN_TIMING_BY_BIT_RATE_BPS.get(bitRateBps)
  if (!timing)
    throw new Error(
      `No DDR3 limits for ${bitRateBps / 1e6} Mbps; supported: ${[
        ...DDR3_SPEED_BIN_TIMING_BY_BIT_RATE_BPS.keys(),
      ]
        .map((supportedBps) => `${supportedBps / 1e6} Mbps`)
        .join(", ")}.`,
    )
  const clockPeriodSeconds = 2 / bitRateBps
  const referenceVolts = ioSupplyVolts / 2
  return {
    bitRateBps,
    unitIntervalSeconds: 1 / bitRateBps,
    referenceVolts,
    setupThresholds: {
      inputHighVolts: referenceVolts + 0.175,
      inputLowVolts: referenceVolts - 0.175,
    },
    holdThresholds: {
      inputHighVolts: referenceVolts + 0.1,
      inputLowVolts: referenceVolts - 0.1,
    },
    writeSetupSeconds: timing.writeSetupSeconds,
    writeHoldSeconds: timing.writeHoldSeconds,
    readSetupSeconds: timing.strobeToDataSkewSeconds,
    readHoldSeconds:
      clockPeriodSeconds / 2 -
      DATA_HOLD_FROM_STROBE_CLOCK_FRACTION * clockPeriodSeconds,
    strobeCrossingOffsetVolts: 0.15,
  }
}

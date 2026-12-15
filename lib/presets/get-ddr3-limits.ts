import type { MemoryLinkLimits } from "../types/memory-link-limits"
import { DDR3_SPEED_BIN_TIMINGS } from "./ddr3-speed-bin-timings"

/** AC175: the data input level, from VREF, a bit must reach before the strobe. */
const DDR3_SETUP_THRESHOLD_VOLTS = 0.175

/** DC100: the data input level, from VREF, a bit must stay beyond after the strobe. */
const DDR3_HOLD_THRESHOLD_VOLTS = 0.1

/** VIX(DQS): the largest strobe crossing offset from VREF, either way. */
const DDR3_STROBE_CROSSING_OFFSET_VOLTS = 0.15

/** tQH, the shortest data valid time after the strobe, as a fraction of the clock period. */
const DDR3_DATA_HOLD_FROM_STROBE_CLOCK_FRACTION = 0.38

/** Nominal DDR3 I/O supply, VDDQ. */
const DDR3_NOMINAL_IO_SUPPLY_VOLTS = 1.5

/** Bits per data line in one clock period at double data rate. */
const BITS_PER_CLOCK_PERIOD = 2

/** Bits per second in one Mbps, for messages. */
const BPS_PER_MBPS = 1e6

/**
 * DDR3 limits from JESD79-3F: tDS(base) at AC175 and tDH(base) at DC100 for
 * 1 V/ns data and 2 V/ns strobe slew (no slew derating), tDQSQ, tQH 0.38 tCK,
 * and VIX(DQS) ±150 mV. Thresholds and the strobe crossing are measured from
 * half of `ioSupplyVolts`, so a supply corner moves them too. Only 1066 Mbps
 * is supported so far.
 */
export function getDdr3Limits({
  bitRateBps,
  ioSupplyVolts = DDR3_NOMINAL_IO_SUPPLY_VOLTS,
}: {
  bitRateBps: number
  ioSupplyVolts?: number
}): MemoryLinkLimits {
  const timing = DDR3_SPEED_BIN_TIMINGS.find(
    (bin) => bin.bitRateBps === bitRateBps,
  )
  if (!timing) {
    const supported = DDR3_SPEED_BIN_TIMINGS.map(
      (bin) => `${bin.bitRateBps / BPS_PER_MBPS} Mbps`,
    )
    throw new Error(
      `No DDR3 limits for ${bitRateBps / BPS_PER_MBPS} Mbps; supported: ${supported.join(", ")}.`,
    )
  }
  const clockPeriodSeconds = BITS_PER_CLOCK_PERIOD / bitRateBps
  const referenceVolts = ioSupplyVolts / 2
  return {
    bitRateBps,
    unitIntervalSeconds: 1 / bitRateBps,
    referenceVolts,
    setupThresholds: {
      inputHighVolts: referenceVolts + DDR3_SETUP_THRESHOLD_VOLTS,
      inputLowVolts: referenceVolts - DDR3_SETUP_THRESHOLD_VOLTS,
    },
    holdThresholds: {
      inputHighVolts: referenceVolts + DDR3_HOLD_THRESHOLD_VOLTS,
      inputLowVolts: referenceVolts - DDR3_HOLD_THRESHOLD_VOLTS,
    },
    writeSetupSeconds: timing.writeSetupSeconds,
    writeHoldSeconds: timing.writeHoldSeconds,
    readSetupSeconds: timing.strobeToDataSkewSeconds,
    readHoldSeconds:
      clockPeriodSeconds / 2 -
      DDR3_DATA_HOLD_FROM_STROBE_CLOCK_FRACTION * clockPeriodSeconds,
    strobeCrossingOffsetVolts: DDR3_STROBE_CROSSING_OFFSET_VOLTS,
  }
}

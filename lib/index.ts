export type { InputThresholds, ThresholdCrossing, Waveform } from "./types"
export { getVoltageAtTime } from "./get-voltage-at-time"
export { getThresholdCrossings } from "./get-threshold-crossings"
export { getDifferentialWaveform } from "./get-differential-waveform"
export { getEyeHeightMargin } from "./get-eye-height-margin"
export {
  getSetupHoldTimes,
  type SetupHoldTimes,
} from "./get-setup-hold-times"
export {
  getDifferentialCrossingOffsets,
  type DifferentialCrossingOffsets,
} from "./get-differential-crossing-offsets"
export {
  DDR3_1066_LIMITS,
  type MemoryLinkLimits,
} from "./presets/ddr3-1066-limits"

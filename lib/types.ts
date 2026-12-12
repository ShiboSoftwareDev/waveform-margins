/** Voltage samples at increasing times, as the signal integrity pipeline records them. */
export interface Waveform {
  timestampsSeconds: number[]
  voltageLevels: number[]
}

/** A receiver's input thresholds: above `inputHighVolts` reads high, below `inputLowVolts` reads low. */
export interface InputThresholds {
  inputHighVolts: number
  inputLowVolts: number
}

/** Where a waveform crosses a threshold, linearly interpolated between samples. */
export interface ThresholdCrossing {
  timeSeconds: number
  isRising: boolean
}

/** A receiver's input thresholds: above `inputHighVolts` reads high, below `inputLowVolts` reads low. */
export interface InputThresholds {
  inputHighVolts: number
  inputLowVolts: number
}

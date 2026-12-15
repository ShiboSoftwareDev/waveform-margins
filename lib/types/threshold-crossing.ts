/** Where a waveform crosses a threshold, linearly interpolated between samples. */
export interface ThresholdCrossing {
  timeSeconds: number
  isRising: boolean
}

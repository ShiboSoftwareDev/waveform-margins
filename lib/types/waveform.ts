/** Voltage samples at increasing times, as the signal integrity pipeline records them. */
export interface Waveform {
  timestampsSeconds: number[]
  voltageLevels: number[]
}

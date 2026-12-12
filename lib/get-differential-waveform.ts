import type { Waveform } from "./types"

/** The positive leg minus the negative leg; both legs must share timestamps. */
export function getDifferentialWaveform({
  positiveWaveform,
  negativeWaveform,
}: {
  positiveWaveform: Waveform
  negativeWaveform: Waveform
}): Waveform {
  if (
    positiveWaveform.timestampsSeconds.length !==
    negativeWaveform.timestampsSeconds.length
  )
    throw new Error("Differential legs must share timestamps.")
  return {
    timestampsSeconds: positiveWaveform.timestampsSeconds,
    voltageLevels: positiveWaveform.voltageLevels.map(
      (positiveVolts, i) => positiveVolts - negativeWaveform.voltageLevels[i]!,
    ),
  }
}

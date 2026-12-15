import type { Waveform } from "./types/waveform"

/** The positive leg minus the negative leg; both legs must share timestamps. */
export function getDifferentialWaveform({
  positiveWaveform,
  negativeWaveform,
}: {
  positiveWaveform: Waveform
  negativeWaveform: Waveform
}): Waveform {
  const positiveTimes = positiveWaveform.timestampsSeconds
  const negativeTimes = negativeWaveform.timestampsSeconds
  if (
    positiveTimes.length !== negativeTimes.length ||
    positiveTimes.some((timeSeconds, i) => timeSeconds !== negativeTimes[i])
  )
    throw new Error("Differential legs must share timestamps.")
  return {
    timestampsSeconds: positiveTimes,
    voltageLevels: positiveWaveform.voltageLevels.map(
      (positiveVolts, i) => positiveVolts - negativeWaveform.voltageLevels[i]!,
    ),
  }
}

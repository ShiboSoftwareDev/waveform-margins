import type { Waveform } from "./types/waveform"

/** Linearly interpolated voltage at `timeSeconds`, held flat outside the recording. */
export function getVoltageAtTime({
  waveform,
  timeSeconds,
}: {
  waveform: Waveform
  timeSeconds: number
}): number {
  const { timestampsSeconds, voltageLevels } = waveform
  const lastIndex = timestampsSeconds.length - 1
  if (timeSeconds <= timestampsSeconds[0]!) return voltageLevels[0]!
  if (timeSeconds >= timestampsSeconds[lastIndex]!)
    return voltageLevels[lastIndex]!
  let lowIndex = 0
  let highIndex = lastIndex
  while (highIndex - lowIndex > 1) {
    const middleIndex = (lowIndex + highIndex) >> 1
    if (timestampsSeconds[middleIndex]! <= timeSeconds) lowIndex = middleIndex
    else highIndex = middleIndex
  }
  const fraction =
    (timeSeconds - timestampsSeconds[lowIndex]!) /
    (timestampsSeconds[highIndex]! - timestampsSeconds[lowIndex]!)
  return (
    voltageLevels[lowIndex]! +
    fraction * (voltageLevels[highIndex]! - voltageLevels[lowIndex]!)
  )
}

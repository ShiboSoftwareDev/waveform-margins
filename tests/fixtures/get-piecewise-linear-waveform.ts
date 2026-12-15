import type { Waveform } from "../../lib"

/** Straight segments through (timeSeconds, volts) corners, sampled every `stepSeconds`. */
export function getPiecewiseLinearWaveform({
  corners,
  stepSeconds,
}: {
  corners: Array<[timeSeconds: number, volts: number]>
  stepSeconds: number
}): Waveform {
  const timestampsSeconds: number[] = []
  const voltageLevels: number[] = []
  const endSeconds = corners.at(-1)![0]
  let segmentIndex = 0
  for (let i = 0; i * stepSeconds <= endSeconds; i++) {
    const timeSeconds = i * stepSeconds
    while (
      segmentIndex < corners.length - 2 &&
      corners[segmentIndex + 1]![0] < timeSeconds
    )
      segmentIndex++
    const [startSeconds, startVolts] = corners[segmentIndex]!
    const [stopSeconds, stopVolts] = corners[segmentIndex + 1]!
    const fraction = (timeSeconds - startSeconds) / (stopSeconds - startSeconds)
    timestampsSeconds.push(timeSeconds)
    voltageLevels.push(startVolts + fraction * (stopVolts - startVolts))
  }
  return { timestampsSeconds, voltageLevels }
}

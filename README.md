# @tscircuit/waveform-margins

Eye height, setup and hold, and differential crossing margins from simulated
waveforms, such as the receiver waveforms the
[signal integrity pipeline](https://github.com/tscircuit/signal-integrity-pipeline)
records for a `<simulation.pcbtransientchannelsimulation>`.

The functions take thresholds and times as plain numbers, so they work for any
clocked or strobed link. Limits for one standard come as a preset;
`DDR3_1066_LIMITS` is the first.

```ts
import {
  DDR3_1066_LIMITS,
  getDifferentialWaveform,
  getEyeHeightMargin,
  getSetupHoldTimes,
  getThresholdCrossings,
} from "@tscircuit/waveform-margins"

const limits = DDR3_1066_LIMITS
const strobeTimesSeconds = getThresholdCrossings({
  waveform: getDifferentialWaveform({
    positiveWaveform: dqsPositiveWaveform,
    negativeWaveform: dqsNegativeWaveform,
  }),
  thresholdVolts: 0,
  ignoreBeforeSeconds: limits.unitIntervalSeconds,
}).map((crossing) => crossing.timeSeconds)

const eyeHeightMarginVolts = getEyeHeightMargin({
  dataWaveform: dq0Waveform,
  sampleTimesSeconds: strobeTimesSeconds,
  thresholds: limits.setupThresholds,
})
const { worstSetupSeconds, worstHoldSeconds } = getSetupHoldTimes({
  dataWaveform: dq0Waveform,
  sampleTimesSeconds: strobeTimesSeconds,
  unitIntervalSeconds: limits.unitIntervalSeconds,
  setupThresholds: limits.setupThresholds,
  holdThresholds: limits.holdThresholds,
})
const writePasses =
  eyeHeightMarginVolts > 0 &&
  worstSetupSeconds >= limits.writeSetupSeconds &&
  worstHoldSeconds >= limits.writeHoldSeconds
```

A waveform is `{ timestampsSeconds, voltageLevels }`, the shape of each probe
in the pipeline's capture.

| Function | Returns |
| --- | --- |
| `getThresholdCrossings` | every time a waveform crosses a voltage, rising or falling |
| `getDifferentialWaveform` | positive leg minus negative leg |
| `getEyeHeightMargin` | worst volts beyond the input thresholds at the sample times |
| `getSetupHoldTimes` | shortest setup and hold times around the sample times |
| `getDifferentialCrossingOffsets` | lowest and highest pair crossing voltage from a midpoint |

`DDR3_1066_LIMITS` follows JESD79-3F with no slew derating. Write limits apply
at the DRAM's balls. Read limits cover only the DRAM's output timing; the
controller's own input requirement comes on top, and is best checked at the
controller's die.

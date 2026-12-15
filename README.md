# @tscircuit/waveform-margins

Eye height, setup and hold, and differential crossing margins from simulated
waveforms, such as the receiver waveforms the
[signal integrity pipeline](https://github.com/tscircuit/signal-integrity-pipeline)
records for a `<simulation.pcbtransientchannelsimulation>`.

The functions take thresholds and times as plain numbers, so they work for any
clocked or strobed link. Limits for a standard come from a preset function; `getDdr3Limits` is the
first.

```ts
import {
  getDdr3Limits,
  getDifferentialWaveform,
  getEyeHeightMargin,
  getSetupHoldTimes,
  getThresholdCrossings,
} from "@tscircuit/waveform-margins"

const limits = getDdr3Limits({ bitRateBps: 1066e6, ioSupplyVolts: 1.5 })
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

`getDdr3Limits` follows JESD79-3F with no slew derating and supports
1066 Mbps so far. Thresholds and the strobe crossing are measured from half of
`ioSupplyVolts`, so pass the corner's supply when checking a supply corner. Write limits apply
at the DRAM's balls. Read limits cover only the DRAM's output timing; the
controller's own input requirement comes on top, and is best checked at the
controller's die.

## Compared with the pipeline's `strobeBudget`

The signal integrity pipeline's `strobeTiming` and `strobeBudget` check a
run's data around its strobe with one pair of voltage guides. This package
splits the thresholds the way JEDEC memory specs do (setup at the AC level,
hold at the DC level), measures where a differential strobe crosses
(VIX), and ships each standard's limits as a preset. It takes plain
waveforms, so it also works on captures from other simulators.

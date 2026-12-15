/** Shortest setup and hold times across every sample; `Infinity` when the data never switches near one. */
export interface SetupHoldTimes {
  worstSetupSeconds: number
  worstHoldSeconds: number
}

/** When data enters a level's setup threshold and when it leaves its hold threshold. */
export interface LevelEdges {
  enterTimesSeconds: number[]
  leaveTimesSeconds: number[]
}

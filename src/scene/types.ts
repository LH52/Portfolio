import type { Group } from 'three'

export type Model = {
  group: Group
  /** Resting rotation, as [x, y]. */
  tilt: [number, number]
  /** dt in seconds, power from 0 to 1. */
  update: (dt: number, power: number) => void
}

/**
 * Location floor level
 */
export type Floor = 'upper' | 'lower'

/**
 * Lock types for secured locations
 */
export type LockType = 'key' | 'combination' | 'forceable'

/**
 * Location interface
 * Represents a room or area in the game
 */
export interface Location {
  /** Unique identifier */
  id: string

  /** Display name */
  name: string

  /** Brief description */
  description: string

  /** Floor level */
  floor: Floor

  /** Whether location is currently locked */
  isLocked: boolean

  /** Type of lock if secured */
  lockType?: LockType

  /** Required key ID to unlock */
  requiredKey?: string

  /** Combination code to unlock */
  combination?: string

  /** Hint for solving combination */
  combinationHint?: string

  /** Connected location IDs */
  connectedTo: string[]

  /** Player IDs currently in this location */
  players: string[]

  /** Whether location has been visited */
  hasBeenVisited: boolean

  /** Lucide icon for visual representation */
  icon: string

  /** Position coordinates for map rendering */
  position: {
    x: number
    y: number
  }
}

/**
 * Secret passage between locations
 */
export interface SecretPassage {
  from: string
  to: string
  discoveredBy?: string
  requiresAbility?: string
}

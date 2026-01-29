/**
 * Complication type
 */
export type ComplicationType =
  | 'weather'
  | 'evidence_tampered'
  | 'witness_change'
  | 'time_pressure'
  | 'action_penalty'

/**
 * Complication interface
 * Represents a timed event that adds difficulty
 */
export interface Complication {
  /** Unique identifier */
  id: string

  /** Display title */
  title: string

  /** Description of what happens */
  description: string

  /** Type of complication */
  type: ComplicationType

  /** Round number when triggered */
  triggerRound: number

  /** Effect data */
  effect: ComplicationEffect

  /** Whether it's been applied */
  isActive: boolean

  /** Duration in rounds (0 = permanent) */
  duration: number
}

/**
 * Complication effect
 */
export interface ComplicationEffect {
  /** Effect type identifier */
  effectType: string

  /** Effect magnitude */
  value: number

  /** Target (all, specific player, location, etc.) */
  target?: string

  /** Additional data */
  data?: Record<string, unknown>
}

/**
 * Complication schedule for a scenario
 */
export interface ComplicationSchedule {
  round: number
  complication: Complication
}

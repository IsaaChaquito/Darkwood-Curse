/**
 * Solution interface
 * Defines the correct answer to the mystery
 */
export interface Solution {
  /** Unique identifier */
  id: string

  /** Culprit name */
  culprit: string

  /** Murder/crime method */
  method: string

  /** Motive behind the crime */
  motive: string

  /** Key evidence clue IDs required to solve */
  keyEvidence: string[]

  /** Full explanation of the solution */
  explanation: string
}

/**
 * Player accusation
 */
export interface Accusation {
  playerId: string
  culprit: string
  method: string
  motive: string
  timestamp: number
  cluesUsed: string[]
}

/**
 * Accusation validation result
 */
export interface AccusationResult {
  isCorrect: boolean
  correctCulprit: boolean
  correctMethod: boolean
  correctMotive: boolean
  feedback: string
  solution?: Solution
}

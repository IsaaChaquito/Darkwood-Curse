import { Location } from './location.types'
import { ClueCard } from './clue.types'
import { Solution } from './solution.types'

/**
 * Scenario interface
 * Defines a complete mystery scenario with locations, clues, and solutions
 */
export interface Scenario {
  /** Unique identifier */
  id: string

  /** Display name */
  name: string

  /** Brief description */
  description: string

  /** Detailed narrative/backstory */
  narrative: string

  /** All locations in this scenario */
  locations: Location[]

  /** Clue decks organized by location */
  clueDecks: Record<string, ClueCard[]>

  /** Possible solutions (one will be selected randomly) */
  solutions: Solution[]

  /** Visible keys (tokens on the board) */
  visibleKeys: VisibleKey[]

  /** Total clues in scenario */
  totalClues: number

  /** Recommended players */
  recommendedPlayers: {
    min: number
    max: number
  }
}

/**
 * Visible key token on the board
 */
export interface VisibleKey {
  id: string
  name: string
  locationId: string
  description: string
  icon: string
  isTaken: boolean
  takenBy?: string
}

/**
 * Scenario registry entry
 */
export interface ScenarioRegistryEntry {
  id: string
  name: string
  description: string
  difficulty: 'easy' | 'medium' | 'hard'
  estimatedTime: number
  thumbnail?: string
}

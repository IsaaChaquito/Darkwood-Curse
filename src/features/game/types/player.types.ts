import { ClueCard } from './clue.types'
import { Character } from './character.types'

/**
 * Player interface
 * Represents a player in the game with their state and inventory
 */
export interface Player {
  /** Unique identifier for the player */
  id: string

  /** Player's display name */
  name: string

  /** Selected character (if roles are enabled) */
  character?: Character

  /** Current location ID where the player is */
  currentLocation: string

  /** Remaining action points for current turn */
  actions: number

  /** Maximum actions per turn (default 3, 4 for Athlete) */
  maxActions: number

  /** Clue cards collected by this player */
  clues: ClueCard[]

  /** Player's notebook entries */
  notebook: NotebookEntry[]

  /** Whether player has made an accusation */
  hasAccused: boolean

  /** Whether player was eliminated (failed accusation) */
  isEliminated: boolean

  /** Keys in player's possession */
  keys: string[]

  /** Abilities already used (for one-time abilities) */
  usedAbilities: string[]

  /** Player color for UI representation */
  color: string

  /** Player statistics */
  stats: PlayerStats
}

/**
 * Notebook entry for detective notes
 */
export interface NotebookEntry {
  id: string
  type: 'clue' | 'note' | 'theory' | 'suspect' | 'timeline'
  content: string
  timestamp: number
  isImportant: boolean
  category?: string
  relatedClues?: string[]
}

/**
 * Player statistics tracking
 */
export interface PlayerStats {
  actionsTaken: number
  cluesFound: number
  doorsOpened: number
  interrogationsMade: number
  abilitiesUsed: number
}

/**
 * Player action types
 */
export type PlayerActionType =
  | 'move'
  | 'investigate'
  | 'interrogate'
  | 'analyze'
  | 'use_key'
  | 'force_door'
  | 'solve_combination'
  | 'use_ability'
  | 'accuse'

/**
 * Player action interface
 */
export interface PlayerAction {
  type: PlayerActionType
  playerId: string
  targetId?: string
  locationId?: string
  cost: number
  data?: Record<string, unknown>
}

/**
 * Result of a player action
 */
export interface ActionResult {
  success: boolean
  message: string
  data?: Record<string, unknown>
}

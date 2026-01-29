import { Player } from './player.types'
import { Scenario } from './scenario.types'
import { Complication } from './complication.types'
import { Solution } from './solution.types'

/**
 * Game mode types
 */
export type GameMode = 'competitive' | 'cooperative'

/**
 * Game status types
 */
export type GameStatus = 'setup' | 'playing' | 'ended'

/**
 * Main game state interface
 * Represents the complete state of an active game
 */
export interface GameState {
  /** Unique identifier for this game session */
  id: string

  /** Selected scenario configuration */
  scenario: Scenario

  /** Game mode (competitive or cooperative) */
  mode: GameMode

  /** Array of all players in the game */
  players: Player[]

  /** Index of the current active player */
  currentPlayerIndex: number

  /** Current round number */
  round: number

  /** Active complications triggered by the clock */
  complications: Complication[]

  /** The solution to the mystery (hidden from players) */
  solution: Solution

  /** Current status of the game */
  status: GameStatus

  /** Winner player ID (only in competitive mode) */
  winner?: string

  /** Timestamp when game started */
  startedAt: number

  /** Timestamp when game ended */
  endedAt?: number

  /** Whether roles/abilities are enabled */
  rolesEnabled: boolean

  /** Event log for tracking all game actions */
  eventLog: GameEvent[]
}

/**
 * Game event for activity tracking
 */
export interface GameEvent {
  id: string
  playerId: string
  playerName: string
  type: GameEventType
  description: string
  timestamp: number
}

/**
 * Types of game events
 */
export type GameEventType =
  | 'move'
  | 'investigate'
  | 'interrogate'
  | 'analyze'
  | 'use_key'
  | 'force_door'
  | 'solve_combination'
  | 'use_ability'
  | 'accusation'
  | 'turn_start'
  | 'turn_end'
  | 'complication'
  | 'game_start'
  | 'game_end'

/**
 * Game configuration for setup
 */
export interface GameConfig {
  numberOfPlayers: number
  scenarioId: string
  mode: GameMode
  rolesEnabled: boolean
  playerNames: string[]
  selectedCharacters?: string[]
}

/**
 * Game statistics for post-game analysis
 */
export interface GameStatistics {
  totalTurns: number
  totalActions: number
  cluesCollected: number
  doorsOpened: number
  complicationsTriggered: number
  successfulAccusations: number
  failedAccusations: number
  duration: number
}

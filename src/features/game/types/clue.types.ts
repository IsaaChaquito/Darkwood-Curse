/**
 * Clue card types
 */
export type ClueType = 'physical' | 'testimony' | 'key' | 'document'

/**
 * Clue card interface
 * Represents a piece of evidence or information
 */
export interface ClueCard {
  /** Unique identifier */
  id: string

  /** Type of clue */
  type: ClueType

  /** Display title */
  title: string

  /** Detailed description */
  description: string

  /** Location where this clue is found */
  location: string

  /** Whether this is critical evidence for solving */
  isKeyEvidence: boolean

  /** IDs of related clues for connections */
  relatedClues?: string[]

  /** Lucide icon name for visual representation */
  icon: string

  /** Whether this clue has been discovered */
  isDiscovered: boolean

  /** Player ID who found this clue */
  foundBy?: string

  /** Timestamp when discovered */
  discoveredAt?: number
}

/**
 * Clue deck for a location
 */
export interface ClueDeck {
  locationId: string
  cards: ClueCard[]
  remainingCards: number
}

/**
 * Clue connection for linking evidence
 */
export interface ClueConnection {
  clueId1: string
  clueId2: string
  relationship: string
  strength: 'weak' | 'medium' | 'strong'
}

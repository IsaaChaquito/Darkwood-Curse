/**
 * Character ability types
 */
export type AbilityType =
  | 'passive'
  | 'active_once'
  | 'active_limited'
  | 'active_unlimited'

/**
 * Character interface
 * Represents a playable character with unique abilities
 */
export interface Character {
  /** Unique identifier */
  id: string

  /** Display name */
  name: string

  /** Character description */
  description: string

  /** Special ability */
  ability: CharacterAbility

  /** Lucide icon for representation */
  icon: string

  /** Background color for UI */
  color: string
}

/**
 * Character ability interface
 */
export interface CharacterAbility {
  /** Ability name */
  name: string

  /** Detailed description */
  description: string

  /** Type of ability */
  type: AbilityType

  /** Action point cost to use */
  cost: number

  /** Maximum uses (for limited abilities) */
  maxUses?: number

  /** Ability effect identifier */
  effectId: string
}

/**
 * Ability effect types
 */
export type AbilityEffectId =
  | 'extra_starting_clue'
  | 'forensic_choice'
  | 'force_reveal'
  | 'extra_action'
  | 'secret_passage'
  | 'force_door'
  | 'detect_lie'
  | 'puzzle_discount'

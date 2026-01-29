import { Player, GameConfig } from '@/features/game/types'
import { getCharacterById } from '@/features/characters/characters.config'
import { getScenarioById } from '@/features/scenarios/scenarios.registry'

/**
 * Player colors for UI differentiation
 */
const PLAYER_COLORS = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#14b8a6', // teal
  '#f97316', // orange
]

/**
 * Create players from game configuration
 */
export const createPlayers = (config: GameConfig): Player[] => {
  const scenario = getScenarioById(config.scenarioId)
  if (!scenario) {
    throw new Error('Scenario not found')
  }

  // Get starting location (first location in scenario)
  const startingLocation = scenario.locations[0]?.id || 'vestibulo'

  return config.playerNames.map((name, index) => {
    const characterId = config.selectedCharacters?.[index]
    const character = characterId ? getCharacterById(characterId) : undefined

    // Determine max actions (4 for Athlete, 3 for others)
    const maxActions = character?.id === 'athlete' ? 4 : 3

    const player: Player = {
      id: `player_${index + 1}`,
      name: name.trim(),
      character,
      currentLocation: startingLocation,
      actions: maxActions,
      maxActions,
      clues: [],
      notebook: [],
      hasAccused: false,
      isEliminated: false,
      keys: [],
      usedAbilities: [],
      color: PLAYER_COLORS[index] || '#6b7280',
      stats: {
        actionsTaken: 0,
        cluesFound: 0,
        doorsOpened: 0,
        interrogationsMade: 0,
        abilitiesUsed: 0,
      },
    }

    return player
  })
}

/**
 * Shuffle array using Fisher-Yates algorithm
 */
export const shuffle = <T>(array: T[]): T[] => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

/**
 * Generate unique ID
 */
export const generateId = (prefix: string = 'id'): string => {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

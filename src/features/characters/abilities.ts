import { AbilityEffectId } from '@/features/game/types'

/**
 * Character Abilities Implementation
 * Handles the logic for each character's special ability
 */

export interface AbilityContext {
  gameId: string
  playerId: string
  targetId?: string
  locationId?: string
  data?: Record<string, unknown>
}

export interface AbilityResult {
  success: boolean
  message: string
  data?: Record<string, unknown>
}

/**
 * Ability Implementations
 * Each ability has its own implementation logic
 */

export class AbilitySystem {
  /**
   * Execute an ability
   */
  static execute(effectId: AbilityEffectId, context: AbilityContext): AbilityResult {
    switch (effectId) {
      case 'extra_starting_clue':
        return this.extraStartingClue(context)

      case 'forensic_choice':
        return this.forensicChoice(context)

      case 'force_reveal':
        return this.forceReveal(context)

      case 'extra_action':
        return this.extraAction(context)

      case 'secret_passage':
        return this.secretPassage(context)

      case 'force_door':
        return this.forceDoor(context)

      case 'detect_lie':
        return this.detectLie(context)

      case 'puzzle_discount':
        return this.puzzleDiscount(context)

      default:
        return {
          success: false,
          message: 'Habilidad desconocida',
        }
    }
  }

  /**
   * Detective Veterano: Extra starting clue
   */
  private static extraStartingClue(_context: AbilityContext): AbilityResult {
    // This will be handled during game initialization
    return {
      success: true,
      message: 'Recibes 1 pista adicional al inicio del juego',
    }
  }

  /**
   * Forense: Draw 2 cards, choose 1
   */
  private static forensicChoice(_context: AbilityContext): AbilityResult {
    // This modifies the investigate action
    return {
      success: true,
      message: 'Sacas 2 cartas y eliges 1',
      data: {
        drawCount: 2,
        chooseCount: 1,
      },
    }
  }

  /**
   * Periodista: Force another player to reveal a clue
   */
  private static forceReveal(context: AbilityContext): AbilityResult {
    if (!context.targetId) {
      return {
        success: false,
        message: 'Debes seleccionar un jugador objetivo',
      }
    }

    return {
      success: true,
      message: `Fuerzas a revelar una pista del jugador seleccionado`,
      data: {
        targetPlayerId: context.targetId,
      },
    }
  }

  /**
   * Atleta: Extra action point
   */
  private static extraAction(_context: AbilityContext): AbilityResult {
    // This is handled by setting maxActions to 4 in player creation
    return {
      success: true,
      message: 'Tienes 4 puntos de acción en vez de 3',
    }
  }

  /**
   * Conserje: Secret passage
   */
  private static secretPassage(context: AbilityContext): AbilityResult {
    // Define secret passage: Estudio <-> Biblioteca
    const secretPassages = {
      estudio: 'biblioteca',
      biblioteca: 'estudio',
    }

    const currentLocation = context.locationId

    if (!currentLocation || !(currentLocation in secretPassages)) {
      return {
        success: false,
        message: 'No hay pasadizo secreto desde esta ubicación',
      }
    }

    return {
      success: true,
      message: 'Usas el pasadizo secreto',
      data: {
        destinationId: secretPassages[currentLocation as keyof typeof secretPassages],
      },
    }
  }

  /**
   * Ladrón Reformado: Force open a door
   */
  private static forceDoor(context: AbilityContext): AbilityResult {
    if (!context.locationId) {
      return {
        success: false,
        message: 'Debes seleccionar una puerta para abrir',
      }
    }

    return {
      success: true,
      message: 'Abres la puerta con tu ganzúa',
      data: {
        locationId: context.locationId,
      },
    }
  }

  /**
   * Psicólogo: Detect lie in testimony
   */
  private static detectLie(context: AbilityContext): AbilityResult {
    // This requires a testimony clue to analyze
    if (!context.data?.clueId) {
      return {
        success: false,
        message: 'Debes seleccionar un testimonio para analizar',
      }
    }

    // Logic to determine if testimony is a lie
    // For the Victorian Mansion scenario:
    // - clue_comedor_2 (Mayordomo's testimony) is a lie in Solutions 1 & 2
    // - clue_hab_lady_5 (Lady's alibi) might be a lie in Solution 1

    return {
      success: true,
      message: 'Analizas el testimonio buscando señales de engaño',
      data: {
        clueId: context.data.clueId,
        // The game logic will determine if it's actually a lie
      },
    }
  }

  /**
   * Técnico: Puzzle discount
   */
  private static puzzleDiscount(_context: AbilityContext): AbilityResult {
    // This reduces combination solving cost from 2 to 1
    return {
      success: true,
      message: 'Resolver combinaciones te cuesta 1 acción menos',
      data: {
        actionDiscount: 1,
      },
    }
  }
}

/**
 * Helper function to check if player can use ability
 */
export const canUseAbility = (
  abilityType: string,
  usedAbilities: string[],
  abilityId: string,
  maxUses?: number
): boolean => {
  if (abilityType === 'passive' || abilityType === 'active_unlimited') {
    return true
  }

  if (abilityType === 'active_once' || abilityType === 'active_limited') {
    const timesUsed = usedAbilities.filter((id) => id === abilityId).length
    const limit = maxUses ?? 1
    return timesUsed < limit
  }

  return false
}

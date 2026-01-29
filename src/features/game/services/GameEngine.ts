import {
  GameState,
  ActionResult,
  Accusation,
  AccusationResult,
} from '@/features/game/types'

/**
 * GameEngine Service
 * Handles all game logic and state transformations
 * Following Single Responsibility and Open/Closed principles
 */
export class GameEngine {
  /**
   * Move player to a new location
   */
  static movePlayer(
    game: GameState,
    playerId: string,
    targetLocationId: string
  ): ActionResult {
    const player = game.players.find((p) => p.id === playerId)
    const currentLoc = game.scenario.locations.find(
      (loc) => loc.id === player?.currentLocation
    )
    const targetLoc = game.scenario.locations.find(
      (loc) => loc.id === targetLocationId
    )

    if (!player || !currentLoc || !targetLoc) {
      return { success: false, message: 'Jugador o ubicación no encontrada' }
    }

    // Check if target is connected
    if (!currentLoc.connectedTo.includes(targetLocationId)) {
      return { success: false, message: 'Esa ubicación no está conectada' }
    }

    // Check if target is locked (allow movement if player has the required key)
    if (targetLoc.isLocked) {
      const hasRequiredKey = targetLoc.requiredKey && player.keys.includes(targetLoc.requiredKey)
      if (!hasRequiredKey) {
        return { success: false, message: 'Esa ubicación está cerrada y no tienes la llave' }
      }
    }

    // Check actions
    if (player.actions < 1) {
      return { success: false, message: 'No tienes suficientes acciones' }
    }

    return {
      success: true,
      message: `Te has movido a ${targetLoc.name}`,
      data: { targetLocationId },
    }
  }

  /**
   * Investigate current location to draw a clue
   */
  static investigate(
    game: GameState,
    playerId: string
  ): ActionResult {
    const player = game.players.find((p) => p.id === playerId)
    const location = game.scenario.locations.find(
      (loc) => loc.id === player?.currentLocation
    )

    if (!player || !location) {
      return { success: false, message: 'Jugador o ubicación no encontrada' }
    }

    if (location.isLocked) {
      return { success: false, message: 'No puedes investigar una ubicación cerrada' }
    }

    if (player.actions < 2) {
      return { success: false, message: 'Necesitas 2 acciones para investigar' }
    }

    // Get clues for this location
    const locationClues = game.scenario.clueDecks[location.id] || []
    const undiscoveredClues = locationClues.filter((c) => !c.isDiscovered)

    if (undiscoveredClues.length === 0) {
      return {
        success: false,
        message: 'No hay más pistas que descubrir en esta ubicación',
      }
    }

    // Draw a random clue
    const clue = undiscoveredClues[Math.floor(Math.random() * undiscoveredClues.length)]

    return {
      success: true,
      message: `Has descubierto: ${clue.title}`,
      data: { clue },
    }
  }

  /**
   * Use a key to unlock a location
   */
  static useKey(
    game: GameState,
    playerId: string,
    locationId: string,
    keyId: string
  ): ActionResult {
    const player = game.players.find((p) => p.id === playerId)
    const location = game.scenario.locations.find((loc) => loc.id === locationId)

    if (!player || !location) {
      return { success: false, message: 'Jugador o ubicación no encontrada' }
    }

    if (!location.isLocked) {
      return { success: false, message: 'Esta ubicación ya está abierta' }
    }

    if (!player.keys.includes(keyId)) {
      return { success: false, message: 'No tienes esa llave' }
    }

    if (location.requiredKey !== keyId) {
      return { success: false, message: 'Esa llave no abre esta puerta' }
    }

    if (player.actions < 1) {
      return { success: false, message: 'No tienes suficientes acciones' }
    }

    return {
      success: true,
      message: `Has abierto ${location.name}`,
      data: { locationId },
    }
  }

  /**
   * Force open a locked door
   */
  static forceDoor(game: GameState, playerId: string, locationId: string): ActionResult {
    const player = game.players.find((p) => p.id === playerId)
    const location = game.scenario.locations.find((loc) => loc.id === locationId)

    if (!player || !location) {
      return { success: false, message: 'Jugador o ubicación no encontrada' }
    }

    if (!location.isLocked) {
      return { success: false, message: 'Esta ubicación ya está abierta' }
    }

    if (location.lockType !== 'forceable' && location.lockType !== 'key') {
      return {
        success: false,
        message: 'Esta puerta no puede ser forzada (requiere combinación)',
      }
    }

    if (player.actions < 3) {
      return { success: false, message: 'Necesitas 3 acciones para forzar una puerta' }
    }

    return {
      success: true,
      message: `Has forzado la puerta de ${location.name}. ¡Todos fueron notificados!`,
      data: { locationId, notify: true },
    }
  }

  /**
   * Solve a combination lock
   */
  static solveCombination(
    game: GameState,
    playerId: string,
    locationId: string,
    attempt: string
  ): ActionResult {
    const player = game.players.find((p) => p.id === playerId)
    const location = game.scenario.locations.find((loc) => loc.id === locationId)

    if (!player || !location) {
      return { success: false, message: 'Jugador o ubicación no encontrada' }
    }

    if (!location.isLocked || location.lockType !== 'combination') {
      return { success: false, message: 'Esta ubicación no tiene combinación' }
    }

    const actionCost = player.character?.id === 'technician' ? 1 : 2

    if (player.actions < actionCost) {
      return { success: false, message: `Necesitas ${actionCost} acciones` }
    }

    if (attempt.toUpperCase() === location.combination?.toUpperCase()) {
      return {
        success: true,
        message: `¡Combinación correcta! Has abierto ${location.name}`,
        data: { locationId },
      }
    }

    return {
      success: false,
      message: 'Combinación incorrecta',
      data: { hint: location.combinationHint },
    }
  }

  /**
   * Validate an accusation
   */
  static validateAccusation(
    game: GameState,
    accusation: Accusation
  ): AccusationResult {
    const solution = game.solution

    const correctCulprit =
      accusation.culprit.toLowerCase().trim() === solution.culprit.toLowerCase().trim()
    const correctMethod =
      accusation.method.toLowerCase().trim() === solution.method.toLowerCase().trim()
    const correctMotive =
      accusation.motive.toLowerCase().trim() === solution.motive.toLowerCase().trim()

    const isCorrect = correctCulprit && correctMethod && correctMotive

    let feedback = ''
    if (!correctCulprit) {
      feedback += 'El culpable no es correcto. '
    }
    if (!correctMethod) {
      feedback += 'El método no es correcto. '
    }
    if (!correctMotive) {
      feedback += 'El móvil no es correcto. '
    }

    if (isCorrect) {
      feedback = '¡Felicidades! Has resuelto el misterio correctamente.'
    }

    return {
      isCorrect,
      correctCulprit,
      correctMethod,
      correctMotive,
      feedback,
      solution: isCorrect ? solution : undefined,
    }
  }

  /**
   * End current turn and advance to next player
   */
  static endTurn(game: GameState): GameState {
    const nextPlayerIndex = (game.currentPlayerIndex + 1) % game.players.length
    const isNewRound = nextPlayerIndex === 0

    // Reset actions for next player
    const updatedPlayers = game.players.map((p, idx) => {
      if (idx === nextPlayerIndex && !p.isEliminated) {
        return { ...p, actions: p.maxActions }
      }
      return p
    })

    return {
      ...game,
      currentPlayerIndex: nextPlayerIndex,
      round: isNewRound ? game.round + 1 : game.round,
      players: updatedPlayers,
    }
  }

  /**
   * Add a note to player's notebook
   */
  static addNote(
    game: GameState,
    playerId: string,
    content: string
  ): ActionResult {
    const player = game.players.find((p) => p.id === playerId)

    if (!player) {
      return { success: false, message: 'Jugador no encontrado' }
    }

    const note = {
      id: `note_${Date.now()}_${Math.random()}`,
      type: 'note' as const,
      content,
      timestamp: Date.now(),
      isImportant: false,
    }

    return {
      success: true,
      message: 'Nota añadida',
      data: { note },
    }
  }

  /**
   * Check win conditions
   */
  static checkWinCondition(game: GameState): {
    hasWinner: boolean
    winnerId?: string
    gameOver: boolean
  } {
    // Competitive mode: check if anyone made correct accusation
    if (game.mode === 'competitive') {
      const winner = game.players.find(
        (p) => p.hasAccused && !p.isEliminated
      )

      if (winner) {
        return { hasWinner: true, winnerId: winner.id, gameOver: true }
      }

      // Check if all but one eliminated
      const activePlayers = game.players.filter((p) => !p.isEliminated)
      if (activePlayers.length === 1) {
        return {
          hasWinner: true,
          winnerId: activePlayers[0].id,
          gameOver: true,
        }
      }

      // Check if all eliminated
      if (activePlayers.length === 0) {
        return { hasWinner: false, gameOver: true }
      }
    }

    // Cooperative mode: check time limit
    if (game.mode === 'cooperative') {
      if (game.round >= 10) {
        return { hasWinner: false, gameOver: true }
      }
    }

    return { hasWinner: false, gameOver: false }
  }
}

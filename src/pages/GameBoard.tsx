import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameStore, useUIStore } from '@/store'
import { Button, Modal, ConfirmModal } from '@/components/ui'
import { Board } from '@/components/game/Board'
import { PlayerPanel } from '@/components/game/PlayerPanel'
import { ActionMenu } from '@/components/game/ActionMenu'
import { NotebookPanel } from '@/components/game/NotebookPanel'
import { AccusationModal } from '@/components/game/AccusationModal'
import { ClueCard } from '@/components/game/ClueCard'
import { GameEngine } from '@/features/game/services/GameEngine'
import { ClueCard as ClueCardType, NotebookEntry } from '@/features/game/types'
import * as Icons from 'lucide-react'

/**
 * Game Board Page
 * Main game interface with full interactivity
 */
const GameBoard = () => {
  const navigate = useNavigate()
  const { game, updateGame, addGameEvent, nextTurn, endGame } = useGameStore()
  const { showToast } = useUIStore()

  const [showAccusationModal, setShowAccusationModal] = useState(false)
  const [showInvestigateModal, setShowInvestigateModal] = useState(false)
  const [showCombinationModal, setShowCombinationModal] = useState(false)
  const [showEndTurnConfirm, setShowEndTurnConfirm] = useState(false)
  const [discoveredClue, setDiscoveredClue] = useState<ClueCardType | null>(null)
  const [combinationAttempt, setCombinationAttempt] = useState('')

  if (!game) {
    navigate('/')
    return null
  }

  const currentPlayer = game.players[game.currentPlayerIndex]
  const currentLocation = game.scenario.locations.find(
    (loc) => loc.id === currentPlayer.currentLocation
  )
  const connectedLocations = game.scenario.locations.filter(
    (loc) =>
      currentLocation?.connectedTo.includes(loc.id)
  )
  const visibleKeysHere = game.scenario.visibleKeys?.filter(
    (key) => key.locationId === currentLocation?.id
  ) || []

  // Check win condition
  useEffect(() => {
    const winCheck = GameEngine.checkWinCondition(game)
    if (winCheck.gameOver) {
      endGame(winCheck.winnerId)
      navigate('/end')
    }
  }, [game.players, game.round])

  // Handle location selection
  const handleLocationSelect = (locationId: string) => {
    const location = game.scenario.locations.find((l) => l.id === locationId)
    showToast(
      `Ubicación: ${location?.name}`,
      'info'
    )
  }

  // Handle move action
  const handleMove = (targetLocationId: string) => {
    const result = GameEngine.movePlayer(game, currentPlayer.id, targetLocationId)

    if (!result.success) {
      showToast(result.message, 'error')
      return
    }

    // Update game state
    const updatedPlayers = game.players.map((p) =>
      p.id === currentPlayer.id
        ? {
            ...p,
            currentLocation: targetLocationId,
            actions: p.actions - 1,
            stats: { ...p.stats, actionsTaken: p.stats.actionsTaken + 1 },
          }
        : p
    )

    // Update location players
    const updatedLocations = game.scenario.locations.map((loc) => ({
      ...loc,
      players: loc.players.filter((pId) => pId !== currentPlayer.id),
    }))

    const targetLoc = updatedLocations.find((loc) => loc.id === targetLocationId)
    if (targetLoc) {
      targetLoc.players.push(currentPlayer.id)
    }

    updateGame({
      players: updatedPlayers,
      scenario: { ...game.scenario, locations: updatedLocations },
    })

    addGameEvent({
      playerId: currentPlayer.id,
      playerName: currentPlayer.name,
      type: 'move',
      description: `se movió a ${result.message.split('a ')[1]}`,
    })

    showToast(result.message, 'success')
  }

  // Handle investigate action
  const handleInvestigate = () => {
    const result = GameEngine.investigate(game, currentPlayer.id)

    if (!result.success) {
      showToast(result.message, 'error')
      return
    }

    const clue = result.data?.clue as ClueCardType

    // Mark clue as discovered
    const updatedClueDecks = { ...game.scenario.clueDecks }
    Object.keys(updatedClueDecks).forEach((locId) => {
      updatedClueDecks[locId] = updatedClueDecks[locId].map((c) =>
        c.id === clue.id
          ? { ...c, isDiscovered: true, foundBy: currentPlayer.name, discoveredAt: Date.now() }
          : c
      )
    })

    // Add clue to player
    // If it's a key, also add it to player.keys[]
    const updatedPlayers = game.players.map((p) =>
      p.id === currentPlayer.id
        ? {
            ...p,
            clues: [...p.clues, { ...clue, isDiscovered: true, foundBy: currentPlayer.name }],
            keys: clue.type === 'key' ? [...p.keys, clue.id] : p.keys,
            actions: p.actions - 2,
            stats: { ...p.stats, actionsTaken: p.stats.actionsTaken + 2, cluesFound: p.stats.cluesFound + 1 },
          }
        : p
    )

    updateGame({
      players: updatedPlayers,
      scenario: { ...game.scenario, clueDecks: updatedClueDecks },
    })

    addGameEvent({
      playerId: currentPlayer.id,
      playerName: currentPlayer.name,
      type: 'investigate',
      description: `investigó ${currentLocation?.name} y encontró: ${clue.title}`,
    })

    setDiscoveredClue(clue)
    setShowInvestigateModal(true)
  }

  // Handle pick up visible key
  const handlePickUpKey = (keyId: string) => {
    const visibleKey = game.scenario.visibleKeys?.find((k) => k.id === keyId)

    if (!visibleKey) {
      showToast('Llave no encontrada', 'error')
      return
    }

    if (visibleKey.isTaken) {
      showToast('Esta llave ya fue tomada', 'error')
      return
    }

    if (visibleKey.locationId !== currentLocation?.id) {
      showToast('No estás en la ubicación de esta llave', 'error')
      return
    }

    if (currentPlayer.actions < 1) {
      showToast('No tienes suficientes acciones', 'error')
      return
    }

    // Update visible keys
    const updatedVisibleKeys = game.scenario.visibleKeys?.map((k) =>
      k.id === keyId ? { ...k, isTaken: true, takenBy: currentPlayer.id } : k
    )

    // Add key to player
    const updatedPlayers = game.players.map((p) =>
      p.id === currentPlayer.id
        ? {
            ...p,
            keys: [...p.keys, keyId],
            actions: p.actions - 1,
            stats: { ...p.stats, actionsTaken: p.stats.actionsTaken + 1 },
          }
        : p
    )

    updateGame({
      players: updatedPlayers,
      scenario: { ...game.scenario, visibleKeys: updatedVisibleKeys },
    })

    addGameEvent({
      playerId: currentPlayer.id,
      playerName: currentPlayer.name,
      type: 'use_key',
      description: `recogió ${visibleKey.name}`,
    })

    showToast(`Has recogido ${visibleKey.name}`, 'success')
  }

  // Handle use key action
  const handleUseKey = () => {
    if (!currentLocation) {
      showToast('Error de ubicación', 'error')
      return
    }

    if (!currentLocation.isLocked) {
      showToast('Esta ubicación ya está abierta', 'error')
      return
    }

    // Find appropriate key
    const requiredKey = currentLocation.requiredKey
    if (!requiredKey) {
      showToast('Esta ubicación no requiere llave', 'error')
      return
    }

    if (!currentPlayer.keys.includes(requiredKey)) {
      showToast(`No tienes la llave correcta. Necesitas: ${requiredKey}`, 'warning')
      return
    }

    const result = GameEngine.useKey(game, currentPlayer.id, currentLocation.id, requiredKey)

    if (!result.success) {
      showToast(result.message, 'error')
      return
    }

    // Unlock location
    const updatedLocations = game.scenario.locations.map((loc) =>
      loc.id === currentLocation.id ? { ...loc, isLocked: false } : loc
    )

    const updatedPlayers = game.players.map((p) =>
      p.id === currentPlayer.id
        ? {
            ...p,
            actions: p.actions - 1,
            stats: { ...p.stats, actionsTaken: p.stats.actionsTaken + 1, doorsOpened: p.stats.doorsOpened + 1 },
          }
        : p
    )

    updateGame({
      players: updatedPlayers,
      scenario: { ...game.scenario, locations: updatedLocations },
    })

    addGameEvent({
      playerId: currentPlayer.id,
      playerName: currentPlayer.name,
      type: 'use_key',
      description: `abrió ${currentLocation.name} con una llave`,
    })

    showToast(result.message, 'success')
  }

  // Handle force door action
  const handleForceDoor = () => {
    if (!currentLocation) return

    const result = GameEngine.forceDoor(game, currentPlayer.id, currentLocation.id)

    if (!result.success) {
      showToast(result.message, 'error')
      return
    }

    const updatedLocations = game.scenario.locations.map((loc) =>
      loc.id === currentLocation.id ? { ...loc, isLocked: false } : loc
    )

    const updatedPlayers = game.players.map((p) =>
      p.id === currentPlayer.id
        ? {
            ...p,
            actions: p.actions - 3,
            stats: { ...p.stats, actionsTaken: p.stats.actionsTaken + 3, doorsOpened: p.stats.doorsOpened + 1 },
          }
        : p
    )

    updateGame({
      players: updatedPlayers,
      scenario: { ...game.scenario, locations: updatedLocations },
    })

    addGameEvent({
      playerId: currentPlayer.id,
      playerName: currentPlayer.name,
      type: 'force_door',
      description: `forzó la puerta de ${currentLocation.name}`,
    })

    showToast(result.message + ' 🔊', 'warning')
  }

  // Handle solve combination
  const handleSolveCombination = () => {
    setShowCombinationModal(true)
  }

  const handleCombinationSubmit = () => {
    if (!currentLocation) return

    const result = GameEngine.solveCombination(
      game,
      currentPlayer.id,
      currentLocation.id,
      combinationAttempt
    )

    const actionCost = currentPlayer.character?.id === 'technician' ? 1 : 2

    if (result.success) {
      const updatedLocations = game.scenario.locations.map((loc) =>
        loc.id === currentLocation.id ? { ...loc, isLocked: false } : loc
      )

      const updatedPlayers = game.players.map((p) =>
        p.id === currentPlayer.id
          ? {
              ...p,
              actions: p.actions - actionCost,
              stats: {
                ...p.stats,
                actionsTaken: p.stats.actionsTaken + actionCost,
                doorsOpened: p.stats.doorsOpened + 1,
              },
            }
          : p
      )

      updateGame({
        players: updatedPlayers,
        scenario: { ...game.scenario, locations: updatedLocations },
      })

      addGameEvent({
        playerId: currentPlayer.id,
        playerName: currentPlayer.name,
        type: 'solve_combination',
        description: `resolvió la combinación de ${currentLocation.name}`,
      })

      showToast(result.message, 'success')
      setShowCombinationModal(false)
      setCombinationAttempt('')
    } else {
      // Still consume actions on failure
      const updatedPlayers = game.players.map((p) =>
        p.id === currentPlayer.id
          ? {
              ...p,
              actions: p.actions - actionCost,
              stats: { ...p.stats, actionsTaken: p.stats.actionsTaken + actionCost },
            }
          : p
      )

      updateGame({ players: updatedPlayers })

      showToast(result.message, 'error')
      if (result.data?.hint) {
        showToast(`Pista: ${result.data.hint}`, 'info')
      }
    }
  }

  // Handle accusation
  const handleAccuse = () => {
    if (currentPlayer.clues.length < 4) {
      showToast('Necesitas al menos 4 pistas para hacer una acusación', 'warning')
      return
    }

    if (currentPlayer.hasAccused) {
      showToast('Ya has hecho tu acusación', 'error')
      return
    }

    setShowAccusationModal(true)
  }

  const handleAccusationSubmit = (culprit: string, method: string, motive: string) => {
    const accusation = {
      playerId: currentPlayer.id,
      culprit,
      method,
      motive,
      timestamp: Date.now(),
      cluesUsed: currentPlayer.clues.map((c) => c.id),
    }

    const result = GameEngine.validateAccusation(game, accusation)

    const updatedPlayers = game.players.map((p) =>
      p.id === currentPlayer.id
        ? {
            ...p,
            hasAccused: true,
            isEliminated: !result.isCorrect,
            actions: 0,
          }
        : p
    )

    updateGame({ players: updatedPlayers })

    addGameEvent({
      playerId: currentPlayer.id,
      playerName: currentPlayer.name,
      type: 'accusation',
      description: result.isCorrect
        ? `¡resolvió el caso correctamente!`
        : `hizo una acusación incorrecta y fue eliminado`,
    })

    setShowAccusationModal(false)

    if (result.isCorrect) {
      showToast('¡Felicidades! Has resuelto el misterio', 'success')
      setTimeout(() => {
        endGame(currentPlayer.id)
        navigate('/end')
      }, 2000)
    } else {
      showToast(result.feedback, 'error')
      setTimeout(() => {
        handleEndTurn()
      }, 1500)
    }
  }

  // Handle end turn
  const handleEndTurn = () => {
    nextTurn()
    setShowEndTurnConfirm(false)
    showToast(
      `Turno terminado. Ahora es el turno de ${game.players[(game.currentPlayerIndex + 1) % game.players.length].name}`,
      'info'
    )
  }

  // Handle add note
  const handleAddNote = (content: string) => {
    const result = GameEngine.addNote(game, currentPlayer.id, content)

    if (result.success && result.data?.note) {
      const note = result.data.note as NotebookEntry
      const updatedPlayers = game.players.map((p) =>
        p.id === currentPlayer.id
          ? { ...p, notebook: [...p.notebook, note] }
          : p
      )

      updateGame({ players: updatedPlayers })
      showToast('Nota añadida a tu cuaderno', 'success')
    }
  }

  if (!currentLocation) {
    return <div>Error: Ubicación actual no encontrada</div>
  }

  return (
    <div className="min-h-screen bg-gray-900 p-4">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">{game.scenario.name}</h1>
            <div className="text-sm text-gray-400">
              Ronda {game.round} | Modo: {game.mode === 'competitive' ? 'Competitivo' : 'Cooperativo'}
            </div>
          </div>
          <Button variant="ghost" icon={Icons.Home} onClick={() => navigate('/')}>
            Menú
          </Button>
        </div>

        {/* Current Turn Banner */}
        <div className="mb-4 p-4 bg-primary-500/20 border border-primary-500 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Icons.User className="h-5 w-5 text-primary-400" />
              <div>
                <div className="font-bold">Turno de {currentPlayer.name}</div>
                <div className="text-sm text-gray-400">
                  {currentPlayer.character?.name || 'Sin personaje'}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">
                {currentPlayer.actions}/{currentPlayer.maxActions}
              </div>
              <div className="text-xs text-gray-400">Acciones</div>
            </div>
          </div>
        </div>

        {/* Main Game Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Panel - Players */}
          <div className="lg:col-span-3 space-y-4">
            <PlayerPanel
              players={game.players}
              currentPlayerIndex={game.currentPlayerIndex}
              currentPlayerId={currentPlayer.id}
            />

            <ActionMenu
              player={currentPlayer}
              currentLocation={currentLocation}
              connectedLocations={connectedLocations}
              visibleKeysHere={visibleKeysHere}
              onMove={handleMove}
              onInvestigate={handleInvestigate}
              onPickUpKey={handlePickUpKey}
              onUseKey={handleUseKey}
              onForceDoor={handleForceDoor}
              onSolveCombination={handleSolveCombination}
              onAccuse={handleAccuse}
              onEndTurn={() => setShowEndTurnConfirm(true)}
            />
          </div>

          {/* Center - Game Board */}
          <div className="lg:col-span-6">
            <Board
              locations={game.scenario.locations}
              players={game.players}
              visibleKeys={game.scenario.visibleKeys}
              currentPlayerId={currentPlayer.id}
              onLocationSelect={handleLocationSelect}
            />
          </div>

          {/* Right Panel - Notebook */}
          <div className="lg:col-span-3">
            <NotebookPanel player={currentPlayer} onAddNote={handleAddNote} />
          </div>
        </div>

        {/* Event Log */}
        <div className="mt-4 p-4 bg-gray-800 border border-gray-700 rounded-lg">
          <h3 className="text-sm font-bold mb-2 flex items-center gap-2">
            <Icons.ScrollText className="h-4 w-4" />
            Registro de Eventos
          </h3>
          <div className="text-xs text-gray-400 space-y-1 max-h-24 overflow-y-auto">
            {game.eventLog
              .slice(-5)
              .reverse()
              .map((event) => (
                <div key={event.id}>
                  <span className="text-gray-500">[{new Date(event.timestamp).toLocaleTimeString()}]</span>{' '}
                  <span className="text-primary-400">{event.playerName}</span> {event.description}
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      <AccusationModal
        isOpen={showAccusationModal}
        onClose={() => setShowAccusationModal(false)}
        onSubmit={handleAccusationSubmit}
        clueCount={currentPlayer.clues.length}
      />

      <Modal
        isOpen={showInvestigateModal}
        onClose={() => {
          setShowInvestigateModal(false)
          setDiscoveredClue(null)
        }}
        title="¡Pista Descubierta!"
        size="md"
      >
        {discoveredClue && <ClueCard clue={discoveredClue} />}
      </Modal>

      <Modal
        isOpen={showCombinationModal}
        onClose={() => {
          setShowCombinationModal(false)
          setCombinationAttempt('')
        }}
        title="Resolver Combinación"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowCombinationModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCombinationSubmit} disabled={!combinationAttempt.trim()}>
              Probar
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-400">
            {currentLocation.combinationHint || 'Intenta descifrar la combinación'}
          </p>
          <input
            type="text"
            value={combinationAttempt}
            onChange={(e) => setCombinationAttempt(e.target.value)}
            placeholder="Ingresa la combinación"
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary-500"
          />
        </div>
      </Modal>

      <ConfirmModal
        isOpen={showEndTurnConfirm}
        onClose={() => setShowEndTurnConfirm(false)}
        onConfirm={handleEndTurn}
        title="Terminar Turno"
        message={`¿Estás seguro que quieres terminar tu turno? Te quedan ${currentPlayer.actions} acciones.`}
        confirmText="Terminar Turno"
        cancelText="Cancelar"
      />
    </div>
  )
}

export default GameBoard

import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import {
  GameState,
  GameConfig,
  GameEvent,
  PlayerAction,
  ActionResult,
  Complication,
} from '@/features/game/types'
import { getScenarioById } from '@/features/scenarios/scenarios.registry'
import { getRandomSolution } from '@/features/scenarios/VictorianMansion/solutions'
import { createPlayers } from '@/utils/gameHelpers'

/**
 * Game store state interface
 */
interface GameStore {
  // State
  game: GameState | null
  isLoading: boolean
  error: string | null

  // Actions
  initializeGame: (config: GameConfig) => void
  updateGame: (updates: Partial<GameState>) => void
  addGameEvent: (event: Omit<GameEvent, 'id' | 'timestamp'>) => void
  processPlayerAction: (action: PlayerAction) => ActionResult
  nextTurn: () => void
  addComplication: (complication: Complication) => void
  endGame: (winnerId?: string) => void
  resetGame: () => void
  loadGame: (gameId: string) => void
  saveGame: () => void
}

/**
 * Game store using Zustand
 * Manages all game state and core game logic
 */
export const useGameStore = create<GameStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        game: null,
        isLoading: false,
        error: null,

        // Initialize a new game
        initializeGame: (config: GameConfig) => {
          set({ isLoading: true, error: null })

          try {
            // Get scenario
            const scenario = getScenarioById(config.scenarioId)
            if (!scenario) {
              throw new Error('Scenario not found')
            }

            // Create players
            const players = createPlayers(config)

            // Select random solution
            const solution = getRandomSolution()

            // Initialize game state
            const newGame: GameState = {
              id: `game_${Date.now()}`,
              scenario,
              mode: config.mode,
              players,
              currentPlayerIndex: 0,
              round: 1,
              complications: [],
              solution,
              status: 'playing',
              startedAt: Date.now(),
              rolesEnabled: config.rolesEnabled,
              eventLog: [],
            }

            // Add game start event
            const startEvent: GameEvent = {
              id: `event_${Date.now()}`,
              playerId: 'system',
              playerName: 'Sistema',
              type: 'game_start',
              description: `La partida ha comenzado. ${players.length} detectives investigarán el caso.`,
              timestamp: Date.now(),
            }

            newGame.eventLog.push(startEvent)

            set({ game: newGame, isLoading: false })
          } catch (error) {
            set({
              error: error instanceof Error ? error.message : 'Failed to initialize game',
              isLoading: false,
            })
          }
        },

        // Update game state
        updateGame: (updates: Partial<GameState>) => {
          set((state) => ({
            game: state.game ? { ...state.game, ...updates } : null,
          }))
        },

        // Add event to game log
        addGameEvent: (event: Omit<GameEvent, 'id' | 'timestamp'>) => {
          set((state) => {
            if (!state.game) return state

            const newEvent: GameEvent = {
              ...event,
              id: `event_${Date.now()}_${Math.random()}`,
              timestamp: Date.now(),
            }

            return {
              game: {
                ...state.game,
                eventLog: [...state.game.eventLog, newEvent],
              },
            }
          })
        },

        // Process player action
        processPlayerAction: (action: PlayerAction): ActionResult => {
          const { game } = get()

          if (!game) {
            return {
              success: false,
              message: 'No active game',
            }
          }

          // This will be delegated to GameEngine service
          // For now, basic validation
          const player = game.players.find((p) => p.id === action.playerId)

          if (!player) {
            return {
              success: false,
              message: 'Player not found',
            }
          }

          if (player.actions < action.cost) {
            return {
              success: false,
              message: 'Not enough actions',
            }
          }

          // Update player actions
          set((state) => {
            if (!state.game) return state

            return {
              game: {
                ...state.game,
                players: state.game.players.map((p) =>
                  p.id === action.playerId
                    ? { ...p, actions: p.actions - action.cost }
                    : p
                ),
              },
            }
          })

          return {
            success: true,
            message: 'Action processed',
          }
        },

        // Advance to next turn
        nextTurn: () => {
          set((state) => {
            if (!state.game) return state

            const nextPlayerIndex =
              (state.game.currentPlayerIndex + 1) % state.game.players.length

            // If we're back to player 0, increment round
            const isNewRound = nextPlayerIndex === 0
            const newRound = isNewRound ? state.game.round + 1 : state.game.round

            return {
              game: {
                ...state.game,
                currentPlayerIndex: nextPlayerIndex,
                round: newRound,
                players: state.game.players.map((p, idx) =>
                  idx === nextPlayerIndex
                    ? { ...p, actions: p.maxActions }
                    : p
                ),
              },
            }
          })

          // Add turn start event
          const { game } = get()
          if (game) {
            const currentPlayer = game.players[game.currentPlayerIndex]
            get().addGameEvent({
              playerId: currentPlayer.id,
              playerName: currentPlayer.name,
              type: 'turn_start',
              description: `${currentPlayer.name} comienza su turno`,
            })
          }
        },

        // Add complication
        addComplication: (complication: Complication) => {
          set((state) => {
            if (!state.game) return state

            return {
              game: {
                ...state.game,
                complications: [...state.game.complications, complication],
              },
            }
          })

          get().addGameEvent({
            playerId: 'system',
            playerName: 'Sistema',
            type: 'complication',
            description: `Complicación: ${complication.title}`,
          })
        },

        // End game
        endGame: (winnerId?: string) => {
          set((state) => {
            if (!state.game) return state

            return {
              game: {
                ...state.game,
                status: 'ended',
                winner: winnerId,
                endedAt: Date.now(),
              },
            }
          })

          if (winnerId) {
            const { game } = get()
            const winner = game?.players.find((p) => p.id === winnerId)

            if (winner) {
              get().addGameEvent({
                playerId: winnerId,
                playerName: winner.name,
                type: 'game_end',
                description: `${winner.name} ha ganado la partida`,
              })
            }
          }
        },

        // Reset game
        resetGame: () => {
          set({
            game: null,
            isLoading: false,
            error: null,
          })
        },

        // Load game (placeholder for future implementation)
        loadGame: (gameId: string) => {
          set({ isLoading: true, error: null })

          try {
            const savedGames = localStorage.getItem('evidencia_saved_games')
            if (savedGames) {
              const games = JSON.parse(savedGames) as GameState[]
              const game = games.find((g) => g.id === gameId)

              if (game) {
                set({ game, isLoading: false })
              } else {
                set({
                  error: 'Game not found',
                  isLoading: false,
                })
              }
            }
          } catch (error) {
            set({
              error: error instanceof Error ? error.message : 'Failed to load game',
              isLoading: false,
            })
          }
        },

        // Save game
        saveGame: () => {
          const { game } = get()

          if (!game) return

          try {
            const savedGames = localStorage.getItem('evidencia_saved_games')
            const games: GameState[] = savedGames ? JSON.parse(savedGames) : []

            const existingIndex = games.findIndex((g) => g.id === game.id)

            if (existingIndex >= 0) {
              games[existingIndex] = game
            } else {
              games.push(game)
            }

            localStorage.setItem('evidencia_saved_games', JSON.stringify(games))
          } catch (error) {
            console.error('Failed to save game:', error)
          }
        },
      }),
      {
        name: 'evidencia-game-storage',
        partialize: (state) => ({ game: state.game }),
      }
    )
  )
)

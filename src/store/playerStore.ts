import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { Player, NotebookEntry } from '@/features/game/types'

/**
 * Player store state interface
 */
interface PlayerStore {
  // State
  currentPlayerId: string | null

  // Actions
  setCurrentPlayer: (playerId: string) => void
  addClueToPlayer: (playerId: string, clueId: string) => void
  addNotebookEntry: (playerId: string, entry: Omit<NotebookEntry, 'id' | 'timestamp'>) => void
  updateNotebookEntry: (playerId: string, entryId: string, updates: Partial<NotebookEntry>) => void
  deleteNotebookEntry: (playerId: string, entryId: string) => void
  addKeyToPlayer: (playerId: string, keyId: string) => void
  markAbilityUsed: (playerId: string, abilityId: string) => void
  getCurrentPlayer: (players: Player[]) => Player | undefined
}

/**
 * Player store using Zustand
 * Manages player-specific state and actions
 * Works in conjunction with gameStore for player data
 */
export const usePlayerStore = create<PlayerStore>()(
  devtools((set, get) => ({
    // Initial state
    currentPlayerId: null,

    // Set current active player
    setCurrentPlayer: (playerId: string) => {
      set({ currentPlayerId: playerId })
    },

    // Add clue to player (will be synced with gameStore)
    addClueToPlayer: (playerId: string, clueId: string) => {
      // This will interact with gameStore to update player clues
      console.log(`Adding clue ${clueId} to player ${playerId}`)
    },

    // Add notebook entry
    addNotebookEntry: (playerId: string, entry: Omit<NotebookEntry, 'id' | 'timestamp'>) => {
      const newEntry: NotebookEntry = {
        ...entry,
        id: `note_${Date.now()}_${Math.random()}`,
        timestamp: Date.now(),
      }

      // This will be integrated with gameStore
      console.log(`Adding notebook entry for player ${playerId}:`, newEntry)
    },

    // Update notebook entry
    updateNotebookEntry: (playerId: string, entryId: string, updates: Partial<NotebookEntry>) => {
      console.log(`Updating notebook entry ${entryId} for player ${playerId}:`, updates)
    },

    // Delete notebook entry
    deleteNotebookEntry: (playerId: string, entryId: string) => {
      console.log(`Deleting notebook entry ${entryId} for player ${playerId}`)
    },

    // Add key to player
    addKeyToPlayer: (playerId: string, keyId: string) => {
      console.log(`Adding key ${keyId} to player ${playerId}`)
    },

    // Mark ability as used
    markAbilityUsed: (playerId: string, abilityId: string) => {
      console.log(`Marking ability ${abilityId} as used for player ${playerId}`)
    },

    // Get current player from players array
    getCurrentPlayer: (players: Player[]) => {
      const { currentPlayerId } = get()
      return players.find((p) => p.id === currentPlayerId)
    },
  }))
)

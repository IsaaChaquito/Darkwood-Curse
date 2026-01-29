import { Player } from '@/features/game/types'
import { Card, Badge } from '@/components/ui'
import * as Icons from 'lucide-react'

interface PlayerPanelProps {
  players: Player[]
  currentPlayerIndex: number
  currentPlayerId?: string
}

/**
 * PlayerPanel Component
 * Displays all players with their current status
 */
export const PlayerPanel = ({
  players,
  currentPlayerIndex,
  currentPlayerId,
}: PlayerPanelProps) => {
  return (
    <Card variant="elevated" padding="md">
      <h2 className="text-lg font-bold mb-4">Jugadores</h2>
      <div className="space-y-3">
        {players.map((player, index) => {
          const isCurrentTurn = index === currentPlayerIndex
          const isYou = player.id === currentPlayerId

          return (
            <div
              key={player.id}
              className={`p-3 rounded-lg transition-all ${
                isCurrentTurn
                  ? 'bg-primary-500/20 border-2 border-primary-500'
                  : 'bg-gray-700/50 border border-gray-600'
              } ${player.isEliminated ? 'opacity-50' : ''}`}
            >
              {/* Player Name and Character */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: player.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold truncate flex items-center gap-1">
                      {player.name}
                      {isYou && (
                        <Badge variant="primary" size="sm">
                          Tú
                        </Badge>
                      )}
                    </div>
                    {player.character && (
                      <div className="text-xs text-gray-400 truncate">
                        {player.character.name}
                      </div>
                    )}
                  </div>
                </div>
                {isCurrentTurn && (
                  <Icons.Zap className="h-4 w-4 text-primary-400 flex-shrink-0" />
                )}
              </div>

              {/* Stats */}
              {!player.isEliminated ? (
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-gray-400">Acciones:</span>
                    <span className="ml-1 font-bold">
                      {player.actions}/{player.maxActions}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Pistas:</span>
                    <span className="ml-1 font-bold">{player.clues.length}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Llaves:</span>
                    <span className="ml-1 font-bold">{player.keys.length}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Notas:</span>
                    <span className="ml-1 font-bold">{player.notebook.length}</span>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-red-400 flex items-center gap-1">
                  <Icons.XCircle className="h-3 w-3" />
                  Eliminado (acusación incorrecta)
                </div>
              )}

              {/* Ability */}
              {player.character && (
                <div className="mt-2 pt-2 border-t border-gray-600">
                  <div className="text-xs">
                    <div className="text-gray-400 mb-1">
                      {player.character.ability.name}
                    </div>
                    <div className="text-gray-500 text-[10px] line-clamp-2">
                      {player.character.ability.description}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Card>
  )
}

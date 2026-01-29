import { useNavigate } from 'react-router-dom'
import { Trophy, Home, RotateCcw } from 'lucide-react'
import { Button, Card } from '@/components/ui'
import { useGameStore } from '@/store'

/**
 * Game End Page
 * Victory/Defeat screen with statistics
 */
const GameEnd = () => {
  const navigate = useNavigate()
  const { game, resetGame } = useGameStore()

  if (!game || game.status !== 'ended') {
    navigate('/')
    return null
  }

  const winner = game.players.find((p) => p.id === game.winner)
  const isCooperative = game.mode === 'cooperative'
  const duration = game.endedAt ? game.endedAt - game.startedAt : 0
  const durationMinutes = Math.floor(duration / 60000)

  const handleNewGame = () => {
    resetGame()
    navigate('/setup')
  }

  const handleHome = () => {
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-6">
        {/* Victory/Defeat Header */}
        <div className="text-center space-y-4">
          <Trophy className="h-20 w-20 mx-auto text-yellow-500" />
          <h1 className="text-4xl font-bold">
            {isCooperative
              ? winner
                ? '¡Victoria!'
                : 'Derrota'
              : winner
              ? `¡${winner.name} Gana!`
              : 'Partida Terminada'}
          </h1>
          {winner && (
            <p className="text-xl text-gray-300">
              El caso ha sido resuelto correctamente
            </p>
          )}
        </div>

        {/* Statistics */}
        <Card>
          <h2 className="text-2xl font-bold mb-4">Estadísticas</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="text-sm text-gray-400">Duración</div>
              <div className="text-2xl font-bold">{durationMinutes} min</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-gray-400">Rondas</div>
              <div className="text-2xl font-bold">{game.round}</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-gray-400">Modo</div>
              <div className="text-lg font-bold">
                {isCooperative ? 'Cooperativo' : 'Competitivo'}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-gray-400">Jugadores</div>
              <div className="text-lg font-bold">{game.players.length}</div>
            </div>
          </div>
        </Card>

        {/* Player Ranking */}
        <Card>
          <h2 className="text-2xl font-bold mb-4">Jugadores</h2>
          <div className="space-y-2">
            {game.players.map((player, index) => (
              <div
                key={player.id}
                className={`p-3 rounded-lg ${
                  player.id === game.winner
                    ? 'bg-yellow-500/20 border-2 border-yellow-500'
                    : 'bg-gray-700/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold">{index + 1}. </span>
                    {player.name}
                    {player.id === game.winner && ' 👑'}
                  </div>
                  <div className="text-sm text-gray-400">
                    {player.clues.length} pistas
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            size="lg"
            variant="secondary"
            icon={Home}
            onClick={handleHome}
          >
            Menú Principal
          </Button>
          <Button
            size="lg"
            icon={RotateCcw}
            onClick={handleNewGame}
          >
            Nueva Partida
          </Button>
        </div>
      </div>
    </div>
  )
}

export default GameEnd

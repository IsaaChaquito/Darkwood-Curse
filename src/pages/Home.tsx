import { useNavigate } from 'react-router-dom'
import { Play, BookOpen, Trophy } from 'lucide-react'
import { Button, Card } from '@/components/ui'
import { useGameStore } from '@/store'

/**
 * Home Page
 * Landing page with options to start new game or continue
 */
const Home = () => {
  const navigate = useNavigate()
  const { game } = useGameStore()

  const hasActiveGame = game !== null && game.status === 'playing'

  const handleNewGame = () => {
    navigate('/setup')
  }

  const handleContinueGame = () => {
    if (hasActiveGame) {
      navigate('/game')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      <div className="max-w-2xl w-full space-y-8">
        {/* Title */}
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold text-transparent bg-clip-text mystery-gradient">
            EVIDENCIA
          </h1>
          <p className="text-xl text-gray-300">
            Un juego de misterio e investigación
          </p>
          <p className="text-sm text-gray-400 max-w-md mx-auto">
            Reúne pistas, interroga sospechosos y resuelve el caso antes que tus
            oponentes. La verdad está esperando ser descubierta.
          </p>
        </div>

        {/* Main Menu */}
        <Card variant="elevated" className="space-y-4">
          <Button
            size="lg"
            fullWidth
            icon={Play}
            onClick={handleNewGame}
            className="text-lg"
          >
            Nueva Partida
          </Button>

          {hasActiveGame && (
            <Button
              size="lg"
              fullWidth
              variant="secondary"
              icon={Play}
              onClick={handleContinueGame}
              className="text-lg"
            >
              Continuar Partida
            </Button>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              icon={BookOpen}
              onClick={() => {
                // Future: Open rules modal
                alert('Reglas del juego - Próximamente')
              }}
            >
              Reglas
            </Button>

            <Button
              variant="outline"
              icon={Trophy}
              onClick={() => {
                // Future: Open statistics
                alert('Estadísticas - Próximamente')
              }}
            >
              Estadísticas
            </Button>
          </div>
        </Card>

        {/* Quick Info */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <div className="text-2xl font-bold text-primary-400">3-8</div>
            <div className="text-sm text-gray-400">Jugadores</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-primary-400">60-90</div>
            <div className="text-sm text-gray-400">Minutos</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-primary-400">2</div>
            <div className="text-sm text-gray-400">Modos</div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-500">
          <p>Creado con React, TypeScript y TailwindCSS</p>
          <p className="mt-1">v1.0.0</p>
        </div>
      </div>
    </div>
  )
}

export default Home

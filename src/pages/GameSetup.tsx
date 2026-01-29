import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Play } from 'lucide-react'
import { Button, Card } from '@/components/ui'
import { GameMode } from '@/features/game/types'
import { getAllScenarios, getScenarioById } from '@/features/scenarios/scenarios.registry'
import { getAllCharacters } from '@/features/characters/characters.config'
import { useGameStore } from '@/store'

/**
 * Game Setup Page
 * Configure all game parameters before starting
 */
const GameSetup = () => {
  const navigate = useNavigate()
  const { initializeGame } = useGameStore()

  const [numberOfPlayers, setNumberOfPlayers] = useState(4)
  const [selectedScenario, setSelectedScenario] = useState('victorian_mansion')
  const [gameMode, setGameMode] = useState<GameMode>('competitive')
  const [rolesEnabled, setRolesEnabled] = useState(true)
  const [playerNames, setPlayerNames] = useState<string[]>(
    Array(4).fill('').map((_, i) => `Jugador ${i + 1}`)
  )
  const [selectedCharacters, setSelectedCharacters] = useState<string[]>(
    Array(4).fill('')
  )

  const scenarios = getAllScenarios()
  const characters = getAllCharacters()

  const handlePlayerCountChange = (count: number) => {
    setNumberOfPlayers(count)
    setPlayerNames(Array(count).fill('').map((_, i) => playerNames[i] || `Jugador ${i + 1}`))
    setSelectedCharacters(Array(count).fill(''))
  }

  const handleStartGame = () => {
    const scenario = getScenarioById(selectedScenario)
    if (!scenario) {
      alert('Escenario no encontrado')
      return
    }

    // Validate player names
    if (playerNames.some((name) => !name.trim())) {
      alert('Todos los jugadores deben tener un nombre')
      return
    }

    // Validate characters if roles enabled
    if (rolesEnabled && selectedCharacters.some((char) => !char)) {
      alert('Todos los jugadores deben seleccionar un personaje')
      return
    }

    initializeGame({
      numberOfPlayers,
      scenarioId: selectedScenario,
      mode: gameMode,
      rolesEnabled,
      playerNames,
      selectedCharacters: rolesEnabled ? selectedCharacters : undefined,
    })

    navigate('/game')
  }

  return (
    <div className="min-h-screen bg-gray-900 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            icon={ArrowLeft}
            onClick={() => navigate('/')}
          >
            Volver
          </Button>
          <h1 className="text-3xl font-bold">Configuración de Partida</h1>
          <div className="w-24" />
        </div>

        {/* Scenario Selection */}
        <Card>
          <h2 className="text-xl font-bold mb-4">Escenario</h2>
          <div className="space-y-2">
            {scenarios.map((scenario) => (
              <button
                key={scenario.id}
                onClick={() => setSelectedScenario(scenario.id)}
                className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                  selectedScenario === scenario.id
                    ? 'border-primary-500 bg-primary-500/10'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
              >
                <div className="font-bold">{scenario.name}</div>
                <div className="text-sm text-gray-400">{scenario.description}</div>
                <div className="text-xs text-gray-500 mt-2">
                  Dificultad: {scenario.difficulty} | Tiempo: {scenario.estimatedTime} min
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* Game Mode */}
        <Card>
          <h2 className="text-xl font-bold mb-4">Modo de Juego</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setGameMode('competitive')}
              className={`p-4 rounded-lg border-2 transition-all ${
                gameMode === 'competitive'
                  ? 'border-primary-500 bg-primary-500/10'
                  : 'border-gray-700 hover:border-gray-600'
              }`}
            >
              <div className="font-bold">Competitivo</div>
              <div className="text-sm text-gray-400">
                El primer detective en resolver gana
              </div>
            </button>
            <button
              onClick={() => setGameMode('cooperative')}
              className={`p-4 rounded-lg border-2 transition-all ${
                gameMode === 'cooperative'
                  ? 'border-primary-500 bg-primary-500/10'
                  : 'border-gray-700 hover:border-gray-600'
              }`}
            >
              <div className="font-bold">Cooperativo</div>
              <div className="text-sm text-gray-400">
                Todos trabajan juntos para resolver
              </div>
            </button>
          </div>
        </Card>

        {/* Number of Players */}
        <Card>
          <h2 className="text-xl font-bold mb-4">Número de Jugadores</h2>
          <div className="grid grid-cols-6 gap-2">
            {[3, 4, 5, 6, 7, 8].map((count) => (
              <button
                key={count}
                onClick={() => handlePlayerCountChange(count)}
                className={`p-3 rounded-lg border-2 transition-all font-bold ${
                  numberOfPlayers === count
                    ? 'border-primary-500 bg-primary-500/10'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
              >
                {count}
              </button>
            ))}
          </div>
        </Card>

        {/* Roles Toggle */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Usar Personajes</h2>
              <p className="text-sm text-gray-400">
                Cada jugador tendrá una habilidad especial
              </p>
            </div>
            <button
              onClick={() => setRolesEnabled(!rolesEnabled)}
              className={`w-12 h-6 rounded-full transition-all ${
                rolesEnabled ? 'bg-primary-500' : 'bg-gray-600'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  rolesEnabled ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </Card>

        {/* Player Configuration */}
        <Card>
          <h2 className="text-xl font-bold mb-4">Jugadores</h2>
          <div className="space-y-3">
            {Array.from({ length: numberOfPlayers }).map((_, index) => (
              <div key={index} className="flex gap-3">
                <input
                  type="text"
                  value={playerNames[index]}
                  onChange={(e) => {
                    const newNames = [...playerNames]
                    newNames[index] = e.target.value
                    setPlayerNames(newNames)
                  }}
                  placeholder={`Jugador ${index + 1}`}
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary-500"
                />
                {rolesEnabled && (
                  <select
                    value={selectedCharacters[index]}
                    onChange={(e) => {
                      const newChars = [...selectedCharacters]
                      newChars[index] = e.target.value
                      setSelectedCharacters(newChars)
                    }}
                    className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary-500"
                  >
                    <option value="">Seleccionar personaje...</option>
                    {characters
                      .filter(
                        (char) =>
                          !selectedCharacters.includes(char.id) ||
                          selectedCharacters[index] === char.id
                      )
                      .map((char) => (
                        <option key={char.id} value={char.id}>
                          {char.name} - {char.ability.name}
                        </option>
                      ))}
                  </select>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Start Button */}
        <Button
          size="lg"
          fullWidth
          icon={Play}
          onClick={handleStartGame}
          className="text-lg"
        >
          Comenzar Partida
        </Button>
      </div>
    </div>
  )
}

export default GameSetup

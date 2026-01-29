import { Location, Player, VisibleKey } from '@/features/game/types'
import { LocationCard } from './LocationCard'
import { Card } from '@/components/ui'

interface BoardProps {
  locations: Location[]
  players: Player[]
  visibleKeys?: VisibleKey[]
  currentPlayerId: string
  onLocationSelect: (locationId: string) => void
}

/**
 * Board Component
 * Displays the game board with all locations organized by floor
 */
export const Board = ({
  locations,
  players,
  visibleKeys = [],
  currentPlayerId,
  onLocationSelect,
}: BoardProps) => {
  const currentPlayer = players.find((p) => p.id === currentPlayerId)
  const currentLocation = currentPlayer?.currentLocation

  const upperFloorLocations = locations.filter((loc) => loc.floor === 'upper')
  const lowerFloorLocations = locations.filter((loc) => loc.floor === 'lower')

  // Get connected locations for highlighting
  const connectedLocationIds = currentLocation
    ? locations.find((loc) => loc.id === currentLocation)?.connectedTo || []
    : []

  const playerData = players.map((p) => ({
    id: p.id,
    name: p.name,
    color: p.color,
  }))

  // Get keys for each location
  const getKeysForLocation = (locationId: string) => {
    return visibleKeys.filter((k) => k.locationId === locationId)
  }

  return (
    <div className="space-y-6">
      {/* Upper Floor */}
      <Card variant="elevated" padding="md">
        <div className="mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span>Planta Alta</span>
            <span className="text-sm font-normal text-gray-400">
              ({upperFloorLocations.length} ubicaciones)
            </span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {upperFloorLocations.map((location) => (
            <LocationCard
              key={location.id}
              location={location}
              players={playerData}
              visibleKeys={getKeysForLocation(location.id)}
              isCurrentLocation={location.id === currentLocation}
              isConnected={connectedLocationIds.includes(location.id)}
              onSelect={onLocationSelect}
            />
          ))}
        </div>
      </Card>

      {/* Lower Floor */}
      <Card variant="elevated" padding="md">
        <div className="mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span>Planta Baja</span>
            <span className="text-sm font-normal text-gray-400">
              ({lowerFloorLocations.length} ubicaciones)
            </span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {lowerFloorLocations.map((location) => (
            <LocationCard
              key={location.id}
              location={location}
              players={playerData}
              visibleKeys={getKeysForLocation(location.id)}
              isCurrentLocation={location.id === currentLocation}
              isConnected={connectedLocationIds.includes(location.id)}
              onSelect={onLocationSelect}
            />
          ))}
        </div>
      </Card>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-primary-500 rounded" />
          <span>Tu ubicación actual</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border border-green-500 rounded" />
          <span>Ubicación conectada (puedes moverte)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-700 rounded" />
          <span>Otras ubicaciones</span>
        </div>
      </div>
    </div>
  )
}

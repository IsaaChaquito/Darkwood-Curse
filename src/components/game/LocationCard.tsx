import { Location, VisibleKey } from '@/features/game/types'
import { Card } from '@/components/ui'
import * as Icons from 'lucide-react'
import { LucideIcon } from 'lucide-react'

interface LocationCardProps {
  location: Location
  players: Array<{ id: string; name: string; color: string }>
  visibleKeys?: VisibleKey[]
  isCurrentLocation?: boolean
  isConnected?: boolean
  onSelect: (locationId: string) => void
}

/**
 * LocationCard Component
 * Displays a location on the game board with players present
 */
export const LocationCard = ({
  location,
  players,
  visibleKeys = [],
  isCurrentLocation = false,
  isConnected = false,
  onSelect,
}: LocationCardProps) => {
  const Icon = (Icons[location.icon as keyof typeof Icons] as LucideIcon) || Icons.MapPin
  const playersHere = players.filter((p) => location.players.includes(p.id))
  const keysHere = visibleKeys.filter((k) => !k.isTaken)

  const handleClick = () => {
    onSelect(location.id)
  }

  return (
    <Card
      variant={isCurrentLocation ? 'mystery' : 'default'}
      padding="sm"
      hoverable
      onClick={handleClick}
      className={`relative cursor-pointer transition-all ${
        isCurrentLocation
          ? 'ring-2 ring-primary-500 shadow-lg'
          : isConnected
          ? 'ring-1 ring-green-500/50'
          : ''
      } ${location.isLocked ? 'opacity-75' : ''}`}
    >
      <div className="space-y-2">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Icon className="h-4 w-4 flex-shrink-0 text-primary-400" />
            <h3 className="font-bold text-sm truncate">{location.name}</h3>
          </div>
          {location.isLocked && (
            <Icons.Lock className="h-4 w-4 flex-shrink-0 text-red-400" />
          )}
        </div>

        {/* Description */}
        <p className="text-xs text-gray-400 line-clamp-2">
          {location.description}
        </p>

        {/* Players Present */}
        {playersHere.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {playersHere.map((player) => (
              <div
                key={player.id}
                className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs"
                style={{ backgroundColor: `${player.color}20`, color: player.color }}
              >
                <Icons.User className="h-3 w-3" />
                <span className="truncate max-w-[60px]">{player.name}</span>
              </div>
            ))}
          </div>
        )}

        {/* Keys Available */}
        {keysHere.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {keysHere.map((key) => (
              <div
                key={key.id}
                className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-yellow-500/20 text-yellow-300 border border-yellow-500/50"
              >
                <Icons.KeyRound className="h-3 w-3" />
                <span className="truncate">{key.name}</span>
              </div>
            ))}
          </div>
        )}

        {/* Status Indicators */}
        <div className="flex items-center gap-2 text-xs flex-wrap">
          {location.hasBeenVisited && (
            <span className="text-gray-500 flex items-center gap-1">
              <Icons.Check className="h-3 w-3" />
              Visitada
            </span>
          )}
          {location.isLocked && location.lockType === 'combination' && (
            <span className="text-yellow-500 flex items-center gap-1">
              <Icons.Hash className="h-3 w-3" />
              Combinación
            </span>
          )}
          {location.isLocked && location.lockType === 'key' && (
            <span className="text-red-500 flex items-center gap-1">
              <Icons.Key className="h-3 w-3" />
              Cerrada
            </span>
          )}
        </div>
      </div>
    </Card>
  )
}

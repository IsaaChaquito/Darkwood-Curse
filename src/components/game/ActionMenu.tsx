import { Player, Location, VisibleKey } from '@/features/game/types'
import { Button, Card, Badge } from '@/components/ui'
import * as Icons from 'lucide-react'

interface ActionMenuProps {
  player: Player
  currentLocation: Location
  connectedLocations: Location[]
  visibleKeysHere?: VisibleKey[]
  onMove: (locationId: string) => void
  onInvestigate: () => void
  onPickUpKey: (keyId: string) => void
  onUseKey: () => void
  onForceDoor: () => void
  onSolveCombination: () => void
  onAccuse: () => void
  onEndTurn: () => void
}

/**
 * ActionMenu Component
 * Displays available actions for the current player
 */
export const ActionMenu = ({
  player,
  currentLocation,
  connectedLocations,
  visibleKeysHere = [],
  onMove,
  onInvestigate,
  onPickUpKey,
  onUseKey,
  onForceDoor,
  onSolveCombination,
  onAccuse,
  onEndTurn,
}: ActionMenuProps) => {
  const canInvestigate = !currentLocation.isLocked && player.actions >= 2
  const canMove = player.actions >= 1
  const hasRequiredKey = currentLocation.requiredKey && player.keys.includes(currentLocation.requiredKey)
  const canUseKey = currentLocation.isLocked && player.actions >= 1 && hasRequiredKey
  const canForceDoor = currentLocation.isLocked && player.actions >= 3
  const canSolveCombination =
    currentLocation.isLocked &&
    currentLocation.lockType === 'combination' &&
    player.actions >= 2
  const canAccuse = player.clues.length >= 4 && !player.hasAccused
  const availableKeys = visibleKeysHere.filter((k) => !k.isTaken)

  return (
    <Card variant="elevated" padding="md">
      <div className="space-y-4">
        {/* Header */}
        <div>
          <h2 className="text-lg font-bold mb-1">Acciones Disponibles</h2>
          <div className="text-sm text-gray-400">
            Acciones restantes: {player.actions}/{player.maxActions}
          </div>
        </div>

        {/* Current Location Info */}
        <div className="p-3 bg-gray-700/50 rounded-lg">
          <div className="text-xs text-gray-400 mb-1">Ubicación Actual</div>
          <div className="font-bold">{currentLocation.name}</div>
          {currentLocation.isLocked && (
            <div className="text-xs text-red-400 mt-1 flex items-center gap-1">
              <Icons.Lock className="h-3 w-3" />
              Cerrada - {currentLocation.lockType === 'key' ? 'Requiere llave' : 'Requiere combinación'}
            </div>
          )}
        </div>

        {/* Player Keys */}
        {player.keys.length > 0 && (
          <div className="p-3 bg-primary-500/10 rounded-lg border border-primary-500/30">
            <div className="text-xs text-gray-400 mb-2">Tus Llaves</div>
            <div className="flex flex-wrap gap-1">
              {player.keys.map((keyId) => (
                <Badge key={keyId} variant="primary" size="sm">
                  <Icons.Key className="h-3 w-3" />
                  {keyId.replace('llave_', '').replace('_', ' ')}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-2">
          {/* Pick Up Keys */}
          {availableKeys.length > 0 && (
            <div className="space-y-1">
              <div className="text-sm font-medium text-gray-300 flex items-center gap-2">
                <Icons.Key className="h-4 w-4" />
                Recoger Llave (1 acción)
              </div>
              <div className="grid grid-cols-1 gap-1 pl-6">
                {availableKeys.map((key) => (
                  <Button
                    key={key.id}
                    size="sm"
                    variant="secondary"
                    onClick={() => onPickUpKey(key.id)}
                    disabled={player.actions < 1}
                    className="justify-start"
                  >
                    <Icons.KeyRound className="h-4 w-4" />
                    {key.name}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Move */}
          {canMove && connectedLocations.length > 0 && (
            <div className="space-y-1">
              <div className="text-sm font-medium text-gray-300 flex items-center gap-2">
                <Icons.Move className="h-4 w-4" />
                Moverse (1 acción)
              </div>
              <div className="grid grid-cols-1 gap-1 pl-6">
                {connectedLocations
                  .filter((loc) => !loc.isLocked || (loc.requiredKey && player.keys.includes(loc.requiredKey)))
                  .map((loc) => (
                    <Button
                      key={loc.id}
                      size="sm"
                      variant="outline"
                      onClick={() => onMove(loc.id)}
                      className="justify-start"
                    >
                      → {loc.name}
                      {loc.isLocked && loc.requiredKey && player.keys.includes(loc.requiredKey) && (
                        <span className="ml-1 text-yellow-400">
                          <Icons.Key className="h-3 w-3 inline" />
                        </span>
                      )}
                    </Button>
                  ))}
              </div>
            </div>
          )}

          {/* Investigate */}
          <Button
            fullWidth
            variant="primary"
            icon={Icons.Search}
            onClick={onInvestigate}
            disabled={!canInvestigate}
            size="sm"
          >
            Investigar (2 acciones)
          </Button>

          {/* Door Actions */}
          {currentLocation.isLocked && (
            <>
              <Button
                fullWidth
                variant={hasRequiredKey ? "secondary" : "outline"}
                icon={Icons.Key}
                onClick={onUseKey}
                disabled={!canUseKey}
                size="sm"
              >
                {hasRequiredKey
                  ? `Usar Llave (1 acción)`
                  : `Necesitas: ${currentLocation.requiredKey || 'llave'}`}
              </Button>

              {currentLocation.lockType === 'combination' && (
                <Button
                  fullWidth
                  variant="secondary"
                  icon={Icons.Hash}
                  onClick={onSolveCombination}
                  disabled={!canSolveCombination}
                  size="sm"
                >
                  Resolver Combinación (2 acciones)
                </Button>
              )}

              <Button
fullWidth
                variant="danger"
                icon={Icons.ShieldAlert}
                onClick={onForceDoor}
                disabled={!canForceDoor}
                size="sm"
              >
                Forzar Puerta (3 acciones)
              </Button>
            </>
          )}

          {/* Accuse */}
          <Button
            fullWidth
            variant="danger"
            icon={Icons.Gavel}
            onClick={onAccuse}
            disabled={!canAccuse}
            size="sm"
          >
            Hacer Acusación Final
          </Button>

          {/* End Turn */}
          <Button
            fullWidth
            variant="ghost"
            icon={Icons.SkipForward}
            onClick={onEndTurn}
            size="sm"
          >
            Terminar Turno
          </Button>
        </div>

        {/* Help Text */}
        {player.actions === 0 && (
          <div className="text-xs text-yellow-500 p-2 bg-yellow-500/10 rounded">
            Sin acciones. Termina tu turno.
          </div>
        )}
      </div>
    </Card>
  )
}

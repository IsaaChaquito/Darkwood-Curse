import { ClueCard as ClueCardType } from '@/features/game/types'
import { Card, Badge } from '@/components/ui'
import * as Icons from 'lucide-react'
import { LucideIcon } from 'lucide-react'

interface ClueCardProps {
  clue: ClueCardType
  onClick?: () => void
  showLocation?: boolean
  isCompact?: boolean
}

/**
 * ClueCard Component
 * Displays a clue card with all its information
 */
export const ClueCard = ({
  clue,
  onClick,
  showLocation = false,
  isCompact = false,
}: ClueCardProps) => {
  const Icon = (Icons[clue.icon as keyof typeof Icons] as LucideIcon) || Icons.FileText

  const typeColors: Record<string, 'default' | 'primary' | 'success' | 'warning' | 'danger'> = {
    physical: 'primary',
    testimony: 'success',
    key: 'warning',
    document: 'default',
  }

  if (isCompact) {
    return (
      <div
        onClick={onClick}
        className={`flex items-center gap-2 p-2 bg-gray-800 border border-gray-700 rounded-lg ${
          onClick ? 'cursor-pointer hover:border-primary-500' : ''
        } transition-colors`}
      >
        <Icon className="h-4 w-4 text-primary-400 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="font-medium text-sm truncate">{clue.title}</div>
          {showLocation && (
            <div className="text-xs text-gray-500">{clue.location}</div>
          )}
        </div>
        {clue.isKeyEvidence && (
          <Icons.Star className="h-4 w-4 text-yellow-500 flex-shrink-0" />
        )}
      </div>
    )
  }

  return (
    <Card
      variant="elevated"
      padding="md"
      hoverable={!!onClick}
      onClick={onClick}
      className={onClick ? 'cursor-pointer' : ''}
    >
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-1">
            <Icon className="h-5 w-5 text-primary-400" />
            <h3 className="font-bold">{clue.title}</h3>
          </div>
          {clue.isKeyEvidence && (
            <Icons.Star className="h-5 w-5 text-yellow-500 flex-shrink-0" />
          )}
        </div>

        {/* Type Badge */}
        <Badge variant={typeColors[clue.type]} size="sm">
          {clue.type === 'physical' && 'Evidencia Física'}
          {clue.type === 'testimony' && 'Testimonio'}
          {clue.type === 'key' && 'Llave/Herramienta'}
          {clue.type === 'document' && 'Documento'}
        </Badge>

        {/* Description */}
        <p className="text-sm text-gray-300">{clue.description}</p>

        {/* Location */}
        {showLocation && (
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Icons.MapPin className="h-3 w-3" />
            {clue.location}
          </div>
        )}

        {/* Related Clues */}
        {clue.relatedClues && clue.relatedClues.length > 0 && (
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Icons.Link className="h-3 w-3" />
            {clue.relatedClues.length} pista(s) relacionada(s)
          </div>
        )}

        {/* Discovery Info */}
        {clue.isDiscovered && clue.foundBy && (
          <div className="text-xs text-gray-500 flex items-center gap-1">
            <Icons.User className="h-3 w-3" />
            Descubierta por {clue.foundBy}
          </div>
        )}
      </div>
    </Card>
  )
}

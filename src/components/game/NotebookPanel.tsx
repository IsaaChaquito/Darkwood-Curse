import { useState } from 'react'
import { Player } from '@/features/game/types'
import { Card, Button } from '@/components/ui'
import { ClueCard } from './ClueCard'
import * as Icons from 'lucide-react'

interface NotebookPanelProps {
  player: Player
  onAddNote: (note: string) => void
}

/**
 * NotebookPanel Component
 * Interactive detective notebook for viewing clues and taking notes
 */
export const NotebookPanel = ({ player, onAddNote }: NotebookPanelProps) => {
  const [activeTab, setActiveTab] = useState<'clues' | 'notes'>('clues')
  const [newNote, setNewNote] = useState('')

  const handleAddNote = () => {
    if (newNote.trim()) {
      onAddNote(newNote)
      setNewNote('')
    }
  }

  return (
    <Card variant="elevated" padding="md" className="h-full flex flex-col">
      <div className="flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="mb-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Icons.BookOpen className="h-5 w-5" />
            Cuaderno de Detective
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setActiveTab('clues')}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'clues'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Pistas ({player.clues.length})
          </button>
          <button
            onClick={() => setActiveTab('notes')}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'notes'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Notas ({player.notebook.length})
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto min-h-0">
          {activeTab === 'clues' ? (
            <div className="space-y-2">
              {player.clues.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <Icons.SearchX className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Aún no has recolectado pistas</p>
                  <p className="text-xs mt-1">
                    Investiga ubicaciones para encontrar evidencia
                  </p>
                </div>
              ) : (
                player.clues.map((clue) => (
                  <ClueCard
                    key={clue.id}
                    clue={clue}
                    showLocation
                    isCompact
                  />
                ))
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {/* Add Note */}
              <div className="space-y-2">
                <textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Escribe una nota sobre el caso..."
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-primary-500 resize-none"
                  rows={3}
                />
                <Button
                  size="sm"
                  fullWidth
                  icon={Icons.Plus}
                  onClick={handleAddNote}
                  disabled={!newNote.trim()}
                >
                  Añadir Nota
                </Button>
              </div>

              {/* Notes List */}
              {player.notebook.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <Icons.StickyNote className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No has tomado notas aún</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {player.notebook
                    .slice()
                    .reverse()
                    .map((note) => (
                      <div
                        key={note.id}
                        className="p-3 bg-gray-800 border border-gray-700 rounded-lg"
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div className="text-xs text-gray-500">
                            {new Date(note.timestamp).toLocaleString()}
                          </div>
                          {note.isImportant && (
                            <Icons.Star className="h-3 w-3 text-yellow-500" />
                          )}
                        </div>
                        <p className="text-sm text-gray-300">{note.content}</p>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}

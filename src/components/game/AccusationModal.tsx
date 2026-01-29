import { useState } from 'react'
import { Modal, Button } from '@/components/ui'
import * as Icons from 'lucide-react'

interface AccusationModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (culprit: string, method: string, motive: string) => void
  clueCount: number
}

/**
 * AccusationModal Component
 * Modal for making the final accusation
 */
export const AccusationModal = ({
  isOpen,
  onClose,
  onSubmit,
  clueCount,
}: AccusationModalProps) => {
  const [culprit, setCulprit] = useState('')
  const [method, setMethod] = useState('')
  const [motive, setMotive] = useState('')

  const canSubmit = culprit.trim() && method.trim() && motive.trim()

  const handleSubmit = () => {
    if (canSubmit) {
      onSubmit(culprit.trim(), method.trim(), motive.trim())
      // Reset form
      setCulprit('')
      setMethod('')
      setMotive('')
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Acusación Final"
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            variant="danger"
            icon={Icons.Gavel}
            onClick={handleSubmit}
            disabled={!canSubmit}
          >
            Hacer Acusación
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        {/* Warning */}
        <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg">
          <div className="flex items-start gap-3">
            <Icons.AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-bold text-red-400">¡Advertencia!</div>
              <p className="text-sm text-gray-300">
                Solo tienes UNA oportunidad para acusar. Si te equivocas, serás
                eliminado del juego y los demás continuarán investigando.
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Pistas recolectadas: {clueCount} (mínimo requerido: 4)
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {/* Culprit */}
          <div>
            <label className="block text-sm font-medium mb-2">
              ¿Quién es el culpable?
            </label>
            <select
              value={culprit}
              onChange={(e) => setCulprit(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary-500 cursor-pointer"
            >
              <option value="">Selecciona al culpable...</option>
              <option value="Lady Catherine">Lady Catherine (Esposa)</option>
              <option value="El Mayordomo">El Mayordomo</option>
              <option value="El Socio de Negocios">El Socio de Negocios</option>
              <option value="El Chef">El Chef</option>
              <option value="La Doncella">La Doncella</option>
              <option value="El Jardinero">El Jardinero</option>
              <option value="El Huésped Misterioso">El Huésped Misterioso</option>
            </select>
          </div>

          {/* Method */}
          <div>
            <label className="block text-sm font-medium mb-2">
              ¿Cuál fue el método utilizado?
            </label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary-500 cursor-pointer"
            >
              <option value="">Selecciona el método...</option>
              <option value="Arsénico en el vino">Arsénico en el vino</option>
              <option value="Veneno de Digital (Digitalis purpurea) del invernadero">Veneno de Digital del invernadero</option>
              <option value="Estrangulamiento">Estrangulamiento</option>
              <option value="Disparo con pistola">Disparo con pistola</option>
              <option value="Veneno en la comida">Veneno en la comida</option>
              <option value="Golpe en la cabeza">Golpe en la cabeza</option>
            </select>
          </div>

          {/* Motive */}
          <div>
            <label className="block text-sm font-medium mb-2">
              ¿Cuál fue el móvil?
            </label>
            <select
              value={motive}
              onChange={(e) => setMotive(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary-500 cursor-pointer"
            >
              <option value="">Selecciona el móvil...</option>
              <option value="Herencia y affaire con el mayordomo">Herencia y affaire con el mayordomo</option>
              <option value="Affaire con Lady Catherine y promesa de dinero">Affaire con Lady Catherine y promesa de dinero</option>
              <option value="El Lord descubrió su fraude contable">El Lord descubrió su fraude contable</option>
              <option value="Venganza por maltrato">Venganza por maltrato</option>
              <option value="Deudas de juego">Deudas de juego</option>
              <option value="Chantaje">Chantaje</option>
              <option value="Celos">Celos</option>
              <option value="Proteger un secreto familiar">Proteger un secreto familiar</option>
            </select>
          </div>
        </div>

        {/* Tips */}
        <div className="p-3 bg-gray-800 rounded-lg">
          <div className="text-sm text-gray-400">
            <div className="font-medium mb-1">Consejos:</div>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>Revisa todas tus pistas antes de acusar</li>
              <li>Busca evidencia que conecte al culpable con el método</li>
              <li>El móvil debe tener sentido con las pistas encontradas</li>
            </ul>
          </div>
        </div>
      </div>
    </Modal>
  )
}

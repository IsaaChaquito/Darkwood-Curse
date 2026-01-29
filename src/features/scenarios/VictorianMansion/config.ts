import { Scenario, VisibleKey } from '@/features/game/types'
import { victorianMansionLocations } from './locations'
import { victorianMansionClues } from './clues'
import { victorianMansionSolutions } from './solutions'

/**
 * Visible keys (tokens) on the board
 */
const visibleKeys: VisibleKey[] = [
  {
    id: 'llave_lord',
    name: 'Llave del Lord',
    locationId: 'vestibulo',
    description: 'La llave maestra del Lord. Da acceso al Estudio.',
    icon: 'KeySquare',
    isTaken: false,
  },
  {
    id: 'llave_cocina',
    name: 'Llave de la Cocina',
    locationId: 'cocina',
    description: 'Llave que abre la Despensa.',
    icon: 'Key',
    isTaken: false,
  },
]

/**
 * Organize clues by location
 */
const organizeCluesByLocation = () => {
  const clueDecks: Record<string, typeof victorianMansionClues> = {}

  victorianMansionLocations.forEach((location) => {
    clueDecks[location.id] = victorianMansionClues.filter(
      (clue) => clue.location === location.id
    )
  })

  return clueDecks
}

/**
 * Victorian Mansion Scenario Configuration
 * Complete mystery scenario with all elements
 */
export const victorianMansionScenario: Scenario = {
  id: 'victorian_mansion',
  name: 'La Mansión Victoriana',
  description:
    'Un Lord ha sido encontrado muerto en su estudio. ¿Fue un accidente, un ataque cardíaco, o algo más siniestro?',

  narrative: `La tormenta azota la vieja mansión mientras los invitados se reúnen en el salón.

  Lord Blackwood, un hombre rico pero no muy querido, fue encontrado muerto esta mañana en su estudio.
  Aparentemente sufrió algún tipo de crisis durante la noche después de la cena.

  Los presentes en la mansión son:
  - Lady Catherine Blackwood, su esposa, una mujer elegante pero distante
  - El Mayordomo, un sirviente leal que lleva años en la casa
  - El Socio de Negocios, hospedado en la mansión para discutir asuntos financieros
  - El personal de servicio: cocinero, criadas, jardinero y portero

  La policía no llegará hasta mañana debido a la tormenta. Es responsabilidad de los presentes
  investigar y descubrir la verdad antes de que el asesino pueda destruir las pruebas...
  o escapar.

  El reloj avanza. La verdad debe ser descubierta.`,

  locations: victorianMansionLocations,
  clueDecks: organizeCluesByLocation(),
  solutions: victorianMansionSolutions,
  visibleKeys,
  totalClues: victorianMansionClues.length,

  recommendedPlayers: {
    min: 3,
    max: 8,
  },
}

/**
 * Clue distribution summary for reference:
 *
 * Estudio: 8 cartas (LOCKED - requires Lord's key)
 * Comedor: 6 cartas
 * Cocina: 7 cartas
 * Habitación Lady: 7 cartas (includes KEY EVIDENCE - Arsenic)
 * Habitación Lord: 6 cartas
 * Biblioteca: 6 cartas (includes poison book)
 * Salón: 5 cartas
 * Vestíbulo: 4 cartas (includes Lord's key)
 * Despensa: 4 cartas (LOCKED - requires Kitchen key)
 * Invernadero: 5 cartas (LOCKED - requires combination 1847BC)
 * Balcón: 3 cartas
 * Pasillo Alto: 2 cartas
 * Habitación Huésped 1: 3 cartas (socio - includes fraud evidence)
 * Habitación Huésped 2: 2 cartas
 *
 * TOTAL: 68 clues
 *
 * Key Evidence Distribution:
 * Solution 1 (Lady Catherine):
 *   - clue_hab_lady_1 (Arsenic)
 *   - clue_hab_lady_2 (Love letter)
 *   - clue_comedor_1 (Poisoned wine)
 *   - clue_estudio_2 (Will)
 *
 * Solution 2 (Mayordomo):
 *   - clue_hab_lady_1 (Arsenic - provided by Lady)
 *   - clue_hab_lady_2 (Love letter)
 *   - clue_comedor_1 (Wine)
 *   - clue_comedor_2 (His own testimony - lie)
 *
 * Solution 3 (Socio):
 *   - clue_estudio_1 (Accounting fraud)
 *   - clue_huesped1_1 (Urgent telegram)
 *   - clue_biblioteca_2 (Poison book)
 *   - clue_invernadero_1 (Missing Digitalis)
 *   - clue_invernadero_2 (Mortar with residue)
 */

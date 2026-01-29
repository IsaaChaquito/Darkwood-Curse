import { Character } from '@/features/game/types'

/**
 * Character Configuration
 * 8 unique playable characters with special abilities
 */

export const characters: Character[] = [
  {
    id: 'detective_veteran',
    name: 'Detective Veterano',
    description: 'Un investigador experimentado con años de casos resueltos.',
    ability: {
      name: 'Experiencia Investigativa',
      description: 'Empieza el juego con 1 pista adicional.',
      type: 'passive',
      cost: 0,
      effectId: 'extra_starting_clue',
    },
    icon: 'Shield',
    color: '#3b82f6', // blue
  },
  {
    id: 'forensic',
    name: 'Forense',
    description: 'Experto en análisis de evidencia física y escenas del crimen.',
    ability: {
      name: 'Análisis Forense',
      description: 'Al investigar la escena del crimen, saca 2 cartas y elige 1.',
      type: 'passive',
      cost: 0,
      effectId: 'forensic_choice',
    },
    icon: 'Microscope',
    color: '#10b981', // green
  },
  {
    id: 'journalist',
    name: 'Periodista',
    description: 'Un reportero astuto que sabe cómo obtener información.',
    ability: {
      name: 'Presión Periodística',
      description: 'Una vez por partida, fuerza a otro jugador a revelar 1 pista.',
      type: 'active_once',
      cost: 2,
      maxUses: 1,
      effectId: 'force_reveal',
    },
    icon: 'Newspaper',
    color: '#f59e0b', // amber
  },
  {
    id: 'athlete',
    name: 'Atleta',
    description: 'Una persona ágil y rápida, capaz de moverse con facilidad.',
    ability: {
      name: 'Agilidad',
      description: 'Tiene 4 puntos de acción en vez de 3 cada turno.',
      type: 'passive',
      cost: 0,
      effectId: 'extra_action',
    },
    icon: 'Zap',
    color: '#ef4444', // red
  },
  {
    id: 'janitor',
    name: 'Conserje',
    description: 'Conoce los secretos y pasadizos ocultos de la mansión.',
    ability: {
      name: 'Pasadizo Secreto',
      description: 'Conoce 1 pasadizo secreto (movimiento gratis entre 2 ubicaciones específicas).',
      type: 'active_unlimited',
      cost: 0,
      effectId: 'secret_passage',
    },
    icon: 'DoorOpen',
    color: '#8b5cf6', // violet
  },
  {
    id: 'reformed_thief',
    name: 'Ladrón Reformado',
    description: 'Un ex-criminal que ahora usa sus habilidades para el bien.',
    ability: {
      name: 'Ganzúa Experta',
      description: 'Puede abrir 1 puerta cerrada sin llave (una vez por partida).',
      type: 'active_once',
      cost: 1,
      maxUses: 1,
      effectId: 'force_door',
    },
    icon: 'KeyRound',
    color: '#6366f1', // indigo
  },
  {
    id: 'psychologist',
    name: 'Psicólogo',
    description: 'Experto en comportamiento humano y detección de mentiras.',
    ability: {
      name: 'Detección de Mentiras',
      description: 'Puede detectar si un testimonio es mentira (una vez por partida).',
      type: 'active_once',
      cost: 2,
      maxUses: 1,
      effectId: 'detect_lie',
    },
    icon: 'Brain',
    color: '#ec4899', // pink
  },
  {
    id: 'technician',
    name: 'Técnico',
    description: 'Hábil con mecanismos, cerraduras y combinaciones.',
    ability: {
      name: 'Maestría Técnica',
      description: 'Los acertijos de combinación cuestan 1 acción menos (mínimo 1).',
      type: 'passive',
      cost: 0,
      effectId: 'puzzle_discount',
    },
    icon: 'Wrench',
    color: '#14b8a6', // teal
  },
]

/**
 * Get character by ID
 */
export const getCharacterById = (id: string): Character | undefined => {
  return characters.find((char) => char.id === id)
}

/**
 * Get all available characters
 */
export const getAllCharacters = (): Character[] => {
  return characters
}

/**
 * Get random character
 */
export const getRandomCharacter = (): Character => {
  const randomIndex = Math.floor(Math.random() * characters.length)
  return characters[randomIndex]
}

/**
 * Get available characters (not yet selected)
 */
export const getAvailableCharacters = (selectedIds: string[]): Character[] => {
  return characters.filter((char) => !selectedIds.includes(char.id))
}

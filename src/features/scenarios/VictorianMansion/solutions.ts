import { Solution } from '@/features/game/types'

/**
 * Victorian Mansion Solutions
 * One of these three will be randomly selected at game start
 */

export const victorianMansionSolutions: Solution[] = [
  // SOLUTION 1: Lady Catherine + Mayordomo (Affaire)
  {
    id: 'solution_1',
    culprit: 'Lady Catherine',
    method: 'Arsénico en el vino',
    motive: 'Herencia y affaire con el mayordomo',
    keyEvidence: [
      'clue_hab_lady_1', // Frasco de arsénico
      'clue_hab_lady_2', // Carta de amor firmada "M" (Mayordomo)
      'clue_comedor_1', // Copa de vino envenenada
      'clue_estudio_2', // Testamento que la favorece
    ],
    explanation: `Lady Catherine, cansada de vivir bajo el control de su esposo avaro y enamorada del mayordomo,
    decidió envenenar al Lord para heredar su fortuna y ser libre de estar con su amante.

    Obtuvo el arsénico de la despensa (donde había veneno para ratas), lo ocultó en su tocador,
    y durante la cena, aprovechó un momento de distracción para verter el veneno en la copa de vino del Lord.

    El mayordomo, su cómplice y amante (identificado por la inicial "M" en la carta de amor),
    se aseguró de servir esa copa específica al Lord y proporcionó la coartada necesaria.

    Con el testamento reciente que la favorecía, Lady Catherine heredaría la fortuna completa
    y podría finalmente vivir libremente con el mayordomo, quien había prometido casarse con ella.`,
  },

  // SOLUTION 2: El Mayordomo (Cómplice Principal)
  {
    id: 'solution_2',
    culprit: 'El Mayordomo',
    method: 'Arsénico en el vino',
    motive: 'Affaire con Lady Catherine y promesa de dinero',
    keyEvidence: [
      'clue_hab_lady_1', // Frasco de arsénico (Lady lo proporcionó)
      'clue_hab_lady_2', // Carta de amor firmada "M"
      'clue_comedor_1', // Copa de vino
      'clue_comedor_2', // Su propio testimonio (mentira)
    ],
    explanation: `El mayordomo, enamorado de Lady Catherine y tentado por la promesa de compartir la herencia,
    fue quien ejecutó el plan de envenenamiento.

    Lady Catherine le proporcionó el arsénico que había tomado de la despensa, y él lo guardó
    temporalmente en la cocina (de ahí el frasco vacío encontrado). Durante la cena,
    aprovechó su posición de confianza para envenenar el vino antes de servirlo al Lord.

    Su testimonio de que "nadie más tocó la copa" es técnicamente cierto, pero omite
    que él mismo la envenenó antes de servirla. Creía que con el Lord muerto,
    Lady Catherine heredaría la fortuna y podrían estar juntos, posiblemente casándose
    después de un tiempo prudencial de luto.`,
  },

  // SOLUTION 3: El Socio de Negocios (Huésped 1)
  {
    id: 'solution_3',
    culprit: 'El Socio de Negocios',
    method: 'Veneno de Digital (Digitalis purpurea) del invernadero',
    motive: 'El Lord descubrió su fraude contable',
    keyEvidence: [
      'clue_estudio_1', // Contabilidad que muestra el fraude
      'clue_huesped1_1', // Telegrama confesando urgencia
      'clue_biblioteca_2', // Libro de plantas venenosas
      'clue_invernadero_1', // Planta Digital faltante
      'clue_invernadero_2', // Mortero con residuos
    ],
    explanation: `El socio de negocios del Lord había estado desviando fondos durante meses,
    acumulando un déficit de £5,000. El Lord finalmente descubrió el fraude y lo confrontó,
    amenazando con denunciarlo a las autoridades, lo que significaría la ruina y probablemente prisión.

    Desesperado, el socio investigó en la biblioteca sobre venenos (de ahí el libro marcado)
    y descubrió que la planta Digitalis purpurea del invernadero era letal. Conocía la combinación
    del invernadero (1847BC, que había anotado previamente), así que entró y cosechó la planta.

    Usando el mortero del invernadero, preparó un extracto del veneno. Durante la cena,
    aprovechó su cercanía al Lord para verter discretamente el veneno en su vino.

    La Digital produce síntomas similares a un ataque cardíaco, lo cual era perfecto
    ya que el Lord tenía problemas cardíacos conocidos. El plan era que pareciera muerte natural.

    El telegrama urgente ("Descubrió el fraude. Debo actuar rápido") y su maleta preparada
    revelan que planeaba huir inmediatamente después de asegurarse de que el Lord muriera.`,
  },
]

/**
 * Helper function to get solution by ID
 */
export const getSolutionById = (id: string): Solution | undefined => {
  return victorianMansionSolutions.find((solution) => solution.id === id)
}

/**
 * Helper function to get random solution
 */
export const getRandomSolution = (): Solution => {
  const randomIndex = Math.floor(Math.random() * victorianMansionSolutions.length)
  return victorianMansionSolutions[randomIndex]
}

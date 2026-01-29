import { ScenarioRegistryEntry, Scenario } from '@/features/game/types'
import { victorianMansionScenario } from './VictorianMansion/config'

/**
 * Scenario Registry
 * Central registry for all available scenarios
 */

export const scenarioRegistry: ScenarioRegistryEntry[] = [
  {
    id: 'victorian_mansion',
    name: 'La Mansión Victoriana',
    description:
      'Un misterio de asesinato clásico en una mansión durante una tormenta. ¿Podrás descubrir quién mató al Lord?',
    difficulty: 'medium',
    estimatedTime: 90, // minutes
  },
  // Future scenarios can be added here
  // {
  //   id: 'noir_city',
  //   name: 'Ciudad Noir',
  //   description: 'Un caso de detectives en una ciudad corrupta de los años 40.',
  //   difficulty: 'hard',
  //   estimatedTime: 120,
  // },
]

/**
 * Scenario instances map
 * Maps scenario IDs to their full configurations
 */
const scenarioInstances: Record<string, Scenario> = {
  victorian_mansion: victorianMansionScenario,
}

/**
 * Get scenario by ID
 */
export const getScenarioById = (id: string): Scenario | undefined => {
  return scenarioInstances[id]
}

/**
 * Get all available scenarios
 */
export const getAllScenarios = (): ScenarioRegistryEntry[] => {
  return scenarioRegistry
}

/**
 * Check if scenario exists
 */
export const scenarioExists = (id: string): boolean => {
  return id in scenarioInstances
}

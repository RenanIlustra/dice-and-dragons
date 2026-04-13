/**
 * Constantes do Jogo
 * 
 * Este arquivo contém apenas wrappers de compatibilidade.
 * - Classes: sistema de Tomos (skill-tomes.js)
 * - Inimigos: sistema de Bestiário (enemies/)
 */

import { getAllClasses, detectAllCombos, calculateSkillDamage, calculateSkillHeal } from './skill-tomes.js';
import { getAllEnemies, getEnemyForWave, createEnemyState } from './enemies/index.js';

// ============================================
// WRAPPERS DE COMPATIBILIDADE
// ============================================

/**
 * Retorna todas as classes
 */
export function getCharacters() {
  return getAllClasses();
}

/**
 * Detecta combinações nos dados
 */
export function getAvailableCombos(dice) {
  return detectAllCombos(dice);
}

/**
 * Calcula dano de uma habilidade
 */
export function calculateDamage(classId, skillId, dice) {
  return calculateSkillDamage(classId, skillId, dice);
}

/**
 * Calcula cura de uma habilidade
 */
export function calculateHeal(classId, skillId, dice) {
  return calculateSkillHeal(classId, skillId, dice);
}

/**
 * Retorna todos os inimigos
 */
export function getEnemies() {
  return getAllEnemies();
}

/**
 * Retorna objeto ENEMIES para compatibilidade (deprecated)
 */
export const ENEMIES = getAllEnemies();

/**
 * Retorna inimigo para uma onda
 */
export { getEnemyForWave };

/**
 * Cria estado de inimigo
 */
export { createEnemyState };

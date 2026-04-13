/**
 * Sistema de Bestiário de Inimigos
 * 
 * Cada inimigo possui:
 * - Stats base (HP, ATK, DEF)
 * - Habilidades especiais com condições de ativação
 * - Comportamento de IA
 * 
 * Para adicionar novo inimigo: crie arquivo em /enemies/ e registre no registry.
 * Para adicionar habilidades: edite o arquivo do inimigo.
 */

import { getEnemyById, getAllEnemies, createEnemyState } from './enemy-tomes.js';

// ============================================
// REGISTRO DE INIMIGOS POR TIER
// ============================================

/**
 * Retorna todos os inimigos como array
 */
export function getAllEnemiesByTier(tier) {
  const allEnemies = getAllEnemies();
  return allEnemies.filter(e => e.tier === tier);
}

/**
 * Retorna inimigo para uma onda específica
 */
export function getEnemyForWave(wave) {
  if (wave <= 3) {
    const tier1 = getAllEnemiesByTier(1);
    return tier1[(wave - 1) % tier1.length];
  }
  if (wave <= 6) {
    const tier2 = getAllEnemiesByTier(2);
    return tier2[(wave - 4) % tier2.length];
  }
  if (wave <= 9) {
    const tier3 = getAllEnemiesByTier(3);
    return tier3[(wave - 7) % tier3.length];
  }
  // Boss waves
  const bosses = getAllEnemiesByTier(4).concat(getAllEnemiesByTier(5));
  return bosses[(wave - 10) % bosses.length];
}

/**
 * Cria estado inicial de um inimigo para batalha
 */
export function spawnEnemy(enemyId) {
  return createEnemyState(enemyId);
}

/**
 * Executa turno do inimigo
 */
export function executeEnemyTurn(enemy, characters, gameState) {
  const tome = getEnemyById(enemy.id);
  if (!tome) return { damage: 0, target: null, log: '' };

  return tome.executeTurn(characters, gameState);
}

/**
 * Verifica se inimigo usa habilidade especial
 */
export function checkEnemySpecialAbility(enemy, dice, characters) {
  const tome = getEnemyById(enemy.id);
  if (!tome) return null;

  return tome.checkSpecialAbility(dice, characters);
}

// Re-export core functions
export { getEnemyById, getAllEnemies, createEnemyState } from './enemy-tomes.js';

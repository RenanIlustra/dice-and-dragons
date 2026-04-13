/**
 * Orquestrador de Tomos de Inimigos
 * 
 * Centraliza o registro de todos os inimigos e fornece
 * métodos para acessar e instanciar inimigos.
 */

import goblinTome from './goblin.js';
import koboldTome from './kobold.js';
import slimeTome from './slime.js';
import orcTome from './orc.js';
import skeletonTome from './skeleton.js';
import spiderTome from './spider.js';
import trollTome from './troll.js';
import ogreTome from './ogre.js';
import warlockTome from './warlock.js';
import dragonTome from './dragon.js';
import demonTome from './demon.js';
import lichTome from './lich.js';

/**
 * Registro de TODOS os inimigos
 * Para adicionar novo inimigo: import + adicione aqui
 */
export const ENEMY_TOMES = {
  // Tier 1 - Fácil
  goblin: goblinTome,
  kobold: koboldTome,
  slime: slimeTome,
  
  // Tier 2 - Médio
  orc: orcTome,
  skeleton: skeletonTome,
  spider: spiderTome,
  
  // Tier 3 - Difícil
  troll: trollTome,
  ogre: ogreTome,
  warlock: warlockTome,
  
  // Tier 4-5 - Boss
  dragon: dragonTome,
  demon: demonTome,
  lich: lichTome,
};

/**
 * Retorna todos os inimigos como array serializável
 */
export function getAllEnemies() {
  return Object.values(ENEMY_TOMES).map(tome => tome.getBase());
}

/**
 * Retorna um inimigo específico pelo ID
 */
export function getEnemyById(id) {
  return ENEMY_TOMES[id] || null;
}

/**
 * Cria estado inicial de um inimigo
 */
export function createEnemyState(enemyId) {
  const tome = ENEMY_TOMES[enemyId];
  if (!tome) return null;

  const base = tome.getBase();
  return {
    id: base.id,
    name: base.name,
    icon: base.icon,
    hp: base.maxHp,
    maxHp: base.maxHp,
    attack: base.attack,
    defense: base.defense,
    tier: base.tier,
    skillIds: base.skillIds,
  };
}

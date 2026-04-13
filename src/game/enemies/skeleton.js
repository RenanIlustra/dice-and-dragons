/**
 * Tomo do Esqueleto Guerreiro 💀
 * 
 * Tier: 2 (Médio)
 * Comportamento: Defesa impenetrável e contra-ataque
 */

const skeletonSkills = {
  /**
   * Golpe de Espada
   */
  swordStrike: {
    id: 'swordStrike',
    name: 'Golpe de Espada',
    icon: '⚔️',
    description: 'Ataque com espada enferrujada',
    condition: () => true,
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      const damage = Math.max(1, enemy.attack - 2);
      return { target: target.id, damage, skill: 'swordStrike' };
    },
  },
  
  /**
   * Postura Defensiva - Aumenta defesa temporariamente
   */
  defensiveStance: {
    id: 'defensiveStance',
    name: 'Postura Defensiva',
    icon: '🛡️',
    description: 'Aumenta defesa por 1 turno',
    
    condition: (enemyState, gameState) => {
      return gameState && gameState.enemyDefending !== true;
    },
    
    execute: () => {
      return { defenseBuff: 4, skill: 'defensiveStance' };
    },
  },
};

const skeletonTome = {
  getBase() {
    return {
      id: 'skeleton',
      name: 'Esqueleto Guerreiro',
      icon: '💀',
      maxHp: 25,
      attack: 7,
      defense: 5,
      tier: 2,
      description: 'Guerreiro morto-vivo com defesa impenetrável',
      skillIds: ['swordStrike', 'defensiveStance'],
    };
  },
  
  getSkill(skillId) {
    return skeletonSkills[skillId] || null;
  },
  
  executeTurn(enemyState, characters) {
    // Alterna entre defesa e ataque
    if (Math.random() < 0.3) {
      return skeletonSkills.defensiveStance.execute(enemyState, characters);
    }
    
    return skeletonSkills.swordStrike.execute(enemyState, characters);
  },
  
  checkSpecialAbility(dice, characters) {
    return {
      name: 'Postura Defensiva',
      icon: '🛡️',
      description: 'Pode aumentar defesa em +4 por um turno!',
    };
  },
};

function findMostDamagedCharacter(characters) {
  const alive = characters.filter(c => c.hp > 0);
  if (alive.length === 0) return null;
  return alive.sort((a, b) => a.hp - b.hp)[0];
}

export default skeletonTome;

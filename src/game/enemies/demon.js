/**
 * Tomo do Demônio 😈
 * 
 * Tier: 5 (Boss Final)
 * Comportamento: Drenagem de vida e invocação
 */

const demonSkills = {
  /**
   * Golpe Infernal
   */
  hellStrike: {
    id: 'hellStrike',
    name: 'Golpe Infernal',
    icon: '⚔️',
    description: 'Ataque com lâmina infernal',
    condition: () => true,
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      const damage = Math.max(1, enemy.attack - 2);
      return { target: target.id, damage, skill: 'hellStrike' };
    },
  },
  
  /**
   * Drenagem de Vida - Causa dano e cura
   */
  lifeDrain: {
    id: 'lifeDrain',
    name: 'Drenagem de Vida',
    icon: '💜',
    description: 'Rouba vida do inimigo',
    
    condition: () => Math.random() < 0.35,
    
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      
      const damage = Math.max(1, Math.floor(enemy.attack * 0.7) - 2);
      const heal = Math.floor(damage * 0.5);
      
      return { 
        target: target.id, 
        damage, 
        skill: 'lifeDrain',
        heal,
        log: `${enemy.icon} Drenagem! Causa ${damage} e recupera ${heal} HP!`
      };
    },
  },
  
  /**
   * Invocação - Invoca minion temporário (bônus de ataque)
   */
  summon: {
    id: 'summon',
    name: 'Invocação',
    icon: '👹',
    description: 'Invoca demônio menor',
    
    condition: (enemyState, gameState) => {
      return enemyState.hp < enemyState.maxHp * 0.3 && (!gameState || !gameState.demonSummoned);
    },
    
    execute: () => {
      return { skill: 'summon', attackBuff: 5, duration: 3 };
    },
  },
};

const demonTome = {
  getBase() {
    return {
      id: 'demon',
      name: 'Demônio',
      icon: '😈',
      maxHp: 100,
      attack: 20,
      defense: 10,
      tier: 5,
      description: 'Lorde demoníaco que drena vida e invoca minions',
      skillIds: ['hellStrike', 'lifeDrain', 'summon'],
    };
  },
  
  getSkill(skillId) {
    return demonSkills[skillId] || null;
  },
  
  executeTurn(enemyState, characters, gameState) {
    // Invocação se HP crítico
    if (demonSkills.summon.condition(enemyState, gameState)) {
      return demonSkills.summon.execute();
    }
    
    // Drenagem de vida
    if (demonSkills.lifeDrain.condition()) {
      const result = demonSkills.lifeDrain.execute(enemyState, characters);
      if (result) return result;
    }
    
    return demonSkills.hellStrike.execute(enemyState, characters);
  },
  
  checkSpecialAbility(dice, characters) {
    return {
      name: 'Drenagem de Vida',
      icon: '💜',
      description: 'Causa dano e recupera 50% do dano como HP!',
    };
  },
};

function findMostDamagedCharacter(characters) {
  const alive = characters.filter(c => c.hp > 0);
  if (alive.length === 0) return null;
  return alive.sort((a, b) => a.hp - b.hp)[0];
}

export default demonTome;

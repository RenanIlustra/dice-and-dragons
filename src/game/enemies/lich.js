/**
 * Tomo do Lich Ancião 🦴
 * 
 * Tier: 5 (Boss Final)
 * Comportamento: Magia arcana suprema e ressurreição
 */

const lichSkills = {
  /**
   * Toque da Morte
   */
  deathTouch: {
    id: 'deathTouch',
    name: 'Toque da Morte',
    icon: '☠️',
    description: 'Toque que consome vida',
    condition: () => true,
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      const damage = Math.max(1, enemy.attack - 2);
      return { target: target.id, damage, skill: 'deathTouch' };
    },
  },
  
  /**
   * Tempestade Arcana - Dano massivo em todos
   */
  arcaneStorm: {
    id: 'arcaneStorm',
    name: 'Tempestade Arcana',
    icon: '⚡',
    description: 'Tempestade de magia arcana',
    
    condition: (enemyState, gameState) => {
      return (!gameState || !gameState.lastArcaneStorm || gameState.turnCount - gameState.lastArcaneStorm > 4);
    },
    
    execute: (enemy, characters) => {
      const damage = Math.max(1, Math.floor(enemy.attack * 0.9) - 2);
      const targets = characters.filter(c => c.hp > 0).map(c => c.id);
      
      return { 
        targets, 
        damage, 
        skill: 'arcaneStorm', 
        aoe: true,
        log: `${enemy.icon} Tempestade Arcana! Todos sofrem ${damage} de dano!`
      };
    },
  },
  
  /**
   * Fugir da Morte - Uma vez por batalha, revive com 50% HP
   */
  cheatDeath: {
    id: 'cheatDeath',
    name: 'Fugir da Morte',
    icon: '💀',
    description: 'Ressuscita uma vez',
    
    condition: (enemyState, gameState) => {
      return enemyState.hp <= 0 && (!gameState || !gameState.lichRevived);
    },
    
    execute: (enemyState) => {
      const reviveHp = Math.floor(enemyState.maxHp * 0.5);
      return { revive: true, hp: reviveHp, skill: 'cheatDeath' };
    },
  },
};

const lichTome = {
  getBase() {
    return {
      id: 'lich',
      name: 'Lich Ancião',
      icon: '🦴',
      maxHp: 120,
      attack: 22,
      defense: 12,
      tier: 5,
      description: 'Mago morto-vivo que ressuscita e causa destruição em massa',
      skillIds: ['deathTouch', 'arcaneStorm', 'cheatDeath'],
    };
  },
  
  getSkill(skillId) {
    return lichSkills[skillId] || null;
  },
  
  executeTurn(enemyState, characters, gameState) {
    // Verifica se precisa ressuscitar
    if (lichSkills.cheatDeath.condition(enemyState, gameState)) {
      return lichSkills.cheatDeath.execute(enemyState);
    }
    
    // Tempestade Arcana (cooldown 4 turnos)
    if (lichSkills.arcaneStorm.condition(enemyState, gameState)) {
      return lichSkills.arcaneStorm.execute(enemyState, characters);
    }
    
    return lichSkills.deathTouch.execute(enemyState, characters);
  },
  
  checkSpecialAbility(dice, characters) {
    return {
      name: 'Tempestade Arcana',
      icon: '⚡',
      description: 'A cada 4 turnos, tempestade causa dano massivo em TODOS!',
    };
  },
};

function findMostDamagedCharacter(characters) {
  const alive = characters.filter(c => c.hp > 0);
  if (alive.length === 0) return null;
  return alive.sort((a, b) => a.hp - b.hp)[0];
}

export default lichTome;

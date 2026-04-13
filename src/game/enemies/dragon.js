/**
 * Tomo do Dragão Negro 🐉
 * 
 * Tier: 4 (Boss)
 * Comportamento: Sopro de fogo e voo
 */

const dragonSkills = {
  /**
   * Garras
   */
  clawAttack: {
    id: 'clawAttack',
    name: 'Garras',
    icon: '🐾',
    description: 'Ataque com garras afiadas',
    condition: () => true,
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      const damage = Math.max(1, enemy.attack - 2);
      return { target: target.id, damage, skill: 'clawAttack' };
    },
  },
  
  /**
   * Sopro de Fogo - Dano em área massivo
   */
  fireBreath: {
    id: 'fireBreath',
    name: 'Sopro de Fogo',
    icon: '🔥',
    description: 'Chama devastadora em todos',
    
    condition: (enemyState, gameState) => {
      return gameState && (!gameState.lastFireBreath || gameState.turnCount - gameState.lastFireBreath > 3);
    },
    
    execute: (enemy, characters) => {
      const damage = Math.max(1, Math.floor(enemy.attack * 0.8) - 2);
      const targets = characters.filter(c => c.hp > 0).map(c => c.id);
      
      return { 
        targets, 
        damage, 
        skill: 'fireBreath', 
        aoe: true,
        log: `${enemy.icon} Sopro de Fogo! Todos os personagens sofrem ${damage} de dano!`
      };
    },
  },
  
  /**
   * Voo - Esquiva de um ataque
   */
  takeFlight: {
    id: 'takeFlight',
    name: 'Voo',
    icon: '🦅',
    description: 'Esquiva do próximo ataque',
    
    condition: (enemyState) => {
      return enemyState.hp < enemyState.maxHp * 0.5;
    },
    
    execute: () => {
      return { skill: 'takeFlight', evading: true, duration: 1 };
    },
  },
};

const dragonTome = {
  getBase() {
    return {
      id: 'dragon',
      name: 'Dragão Negro',
      icon: '🐉',
      maxHp: 80,
      attack: 18,
      defense: 8,
      tier: 4,
      description: 'Dragão ancestral com sopro devastador',
      skillIds: ['clawAttack', 'fireBreath', 'takeFlight'],
    };
  },
  
  getSkill(skillId) {
    return dragonSkills[skillId] || null;
  },
  
  executeTurn(enemyState, characters, gameState) {
    // Voo se HP crítico
    if (dragonSkills.takeFlight.condition(enemyState) && Math.random() < 0.3) {
      return dragonSkills.takeFlight.execute(enemyState);
    }
    
    // Sopro de fogo (cooldown 3 turnos)
    if (dragonSkills.fireBreath.condition(enemyState, gameState)) {
      return dragonSkills.fireBreath.execute(enemyState, characters);
    }
    
    return dragonSkills.clawAttack.execute(enemyState, characters);
  },
  
  checkSpecialAbility(dice, characters) {
    return {
      name: 'Sopro de Fogo',
      icon: '🔥',
      description: 'A cada 3 turnos, causa dano em TODOS os personagens!',
    };
  },
};

function findMostDamagedCharacter(characters) {
  const alive = characters.filter(c => c.hp > 0);
  if (alive.length === 0) return null;
  return alive.sort((a, b) => a.hp - b.hp)[0];
}

export default dragonTome;

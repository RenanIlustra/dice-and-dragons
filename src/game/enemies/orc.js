/**
 * Tomo do Orc 👹
 * 
 * Tier: 2 (Médio)
 * Comportamento: Força bruta e fúria
 */

const orcSkills = {
  /**
   * Ataque Pesado - Sempre disponível
   */
  heavyAttack: {
    id: 'heavyAttack',
    name: 'Golpe Pesado',
    icon: '🪓',
    description: 'Ataque com machado de guerra',
    condition: () => true,
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      const damage = Math.max(1, enemy.attack - 2);
      return { target: target.id, damage, skill: 'heavyAttack' };
    },
  },
  
  /**
   * Fúria - Dano dobrado quando HP baixo
   */
  fury: {
    id: 'fury',
    name: 'Fúria Orc',
    icon: '🔥',
    description: 'Dano dobrado quando enfurecido',
    
    condition: (enemyState) => {
      return enemyState.hp > 0 && enemyState.hp < enemyState.maxHp * 0.4;
    },
    
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      
      const damage = Math.max(1, enemy.attack * 2 - 2);
      return { target: target.id, damage, skill: 'fury' };
    },
  },
};

const orcTome = {
  getBase() {
    return {
      id: 'orc',
      name: 'Orc',
      icon: '👹',
      maxHp: 30,
      attack: 8,
      defense: 4,
      tier: 2,
      description: 'Guerreiro brutal com fúria devastadora',
      skillIds: ['heavyAttack', 'fury'],
    };
  },
  
  getSkill(skillId) {
    return orcSkills[skillId] || null;
  },
  
  executeTurn(enemyState, characters) {
    // Usa fúria se HP baixo
    if (orcSkills.fury.condition(enemyState)) {
      return orcSkills.fury.execute(enemyState, characters);
    }
    
    return orcSkills.heavyAttack.execute(enemyState, characters);
  },
  
  checkSpecialAbility(dice, characters) {
    return {
      name: 'Fúria Orc',
      icon: '🔥',
      description: 'Quando HP baixo (<40%), dano dobrado!',
    };
  },
};

function findMostDamagedCharacter(characters) {
  const alive = characters.filter(c => c.hp > 0);
  if (alive.length === 0) return null;
  return alive.sort((a, b) => a.hp - b.hp)[0];
}

export default orcTome;

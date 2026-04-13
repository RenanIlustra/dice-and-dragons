/**
 * Tomo do Troll 🧌
 * 
 * Tier: 3 (Difícil)
 * Comportamento: Regeneração massiva e fúria
 */

const trollSkills = {
  /**
   * Esmagar - Ataque forte
   */
  crush: {
    id: 'crush',
    name: 'Esmagar',
    icon: '👊',
    description: 'Golpe devastador com porrete',
    condition: () => true,
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      const damage = Math.max(1, enemy.attack - 2);
      return { target: target.id, damage, skill: 'crush' };
    },
  },
  
  /**
   * Regeneração de Troll - Cura massiva
   */
  trollRegen: {
    id: 'trollRegen',
    name: 'Regeneração',
    icon: '💚',
    description: 'Regenera HP massivamente',
    
    condition: (enemyState) => {
      return enemyState.hp > 0 && enemyState.hp < enemyState.maxHp * 0.6;
    },
    
    execute: (enemyState) => {
      const heal = Math.floor(enemyState.maxHp * 0.3);
      return { heal, skill: 'trollRegen' };
    },
  },
};

const trollTome = {
  getBase() {
    return {
      id: 'troll',
      name: 'Troll',
      icon: '🧌',
      maxHp: 50,
      attack: 12,
      defense: 6,
      tier: 3,
      description: 'Gigante regenerativo extremamente resistente',
      skillIds: ['crush', 'trollRegen'],
    };
  },
  
  getSkill(skillId) {
    return trollSkills[skillId] || null;
  },
  
  executeTurn(enemyState, characters) {
    // Regenera se HP baixo
    if (trollSkills.trollRegen.condition(enemyState)) {
      return trollSkills.trollRegen.execute(enemyState);
    }
    
    return trollSkills.crush.execute(enemyState, characters);
  },
  
  checkSpecialAbility(dice, characters) {
    return {
      name: 'Regeneração',
      icon: '💚',
      description: 'Recupera 30% do HP máximo quando HP < 60%!',
    };
  },
};

function findMostDamagedCharacter(characters) {
  const alive = characters.filter(c => c.hp > 0);
  if (alive.length === 0) return null;
  return alive.sort((a, b) => a.hp - b.hp)[0];
}

export default trollTome;

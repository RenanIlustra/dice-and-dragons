/**
 * Tomo do Slime 🟢
 * 
 * Tier: 1 (Fácil)
 * Comportamento: Corrosivo e regenerativo
 */

const slimeSkills = {
  /**
   * Ataque Corrosivo - Ignora defesa
   * Dano = attack (sem redução de defesa)
   */
  corrosiveAttack: {
    id: 'corrosiveAttack',
    name: 'Corrosão',
    icon: '🧪',
    description: 'Ataque que ignora defesa',
    condition: () => true,
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      
      // Slime ignora defesa
      const damage = Math.max(1, enemy.attack);
      return { target: target.id, damage, skill: 'corrosiveAttack', ignoresDefense: true };
    },
  },
  
  /**
   * Regeneração - Recupera HP quando HP baixo
   */
  regenerate: {
    id: 'regenerate',
    name: 'Regeneração',
    icon: '💚',
    description: 'Recupera HP',
    
    condition: (enemyState) => {
      return enemyState.hp > 0 && enemyState.hp < enemyState.maxHp * 0.5;
    },
    
    execute: (enemyState) => {
      const heal = Math.floor(enemyState.maxHp * 0.2);
      return { heal, skill: 'regenerate' };
    },
  },
};

const slimeTome = {
  getBase() {
    return {
      id: 'slime',
      name: 'Slime',
      icon: '🟢',
      maxHp: 10,
      attack: 3,
      defense: 0,
      tier: 1,
      description: 'Gelatina corrosiva que se regenera',
      skillIds: ['corrosiveAttack', 'regenerate'],
    };
  },
  
  getSkill(skillId) {
    return slimeSkills[skillId] || null;
  },
  
  executeTurn(enemyState, characters) {
    // Tenta regenerar se HP baixo
    if (slimeSkills.regenerate.condition(enemyState)) {
      const result = slimeSkills.regenerate.execute(enemyState);
      if (result) return result;
    }
    
    // Senão, ataca ignorando defesa
    return slimeSkills.corrosiveAttack.execute({ attack: 3 }, characters);
  },
  
  checkSpecialAbility(dice, characters) {
    return {
      name: 'Corrosão',
      icon: '🧪',
      description: 'Ataque ignora defesa dos personagens!',
    };
  },
};

function findMostDamagedCharacter(characters) {
  const alive = characters.filter(c => c.hp > 0);
  if (alive.length === 0) return null;
  return alive.sort((a, b) => a.hp - b.hp)[0];
}

export default slimeTome;

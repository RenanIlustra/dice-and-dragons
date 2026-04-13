/**
 * Tomo do Kobold 🦎
 * 
 * Tier: 1 (Fácil)
 * Comportamento: Armadilhas e ataque em grupo
 */

const koboldSkills = {
  /**
   * Ataque Básico
   */
  basicAttack: {
    id: 'basicAttack',
    name: 'Mordida',
    icon: '🦷',
    description: 'Ataque com mordida',
    condition: () => true,
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      const damage = Math.max(1, enemy.attack - 2);
      return { target: target.id, damage, skill: 'basicAttack' };
    },
  },
  
  /**
   * Armadilha - Quando personagem tem HP alto
   * Dano = attack + 2
   */
  trap: {
    id: 'trap',
    name: 'Armadilha',
    icon: '🪤',
    description: 'Armadilha surpresa',
    
    condition: (characters) => {
      return characters.some(c => c.hp > 0 && c.hp === c.maxHp);
    },
    
    execute: (enemy, characters) => {
      const fullHp = characters
        .filter(c => c.hp > 0 && c.hp === c.maxHp)
        .sort(() => Math.random() - 0.5)[0];
      
      if (!fullHp) return null;
      
      const damage = Math.max(1, enemy.attack + 2 - 2);
      return { target: fullHp.id, damage, skill: 'trap' };
    },
  },
};

const koboldTome = {
  getBase() {
    return {
      id: 'kobold',
      name: 'Kobold',
      icon: '🦎',
      maxHp: 12,
      attack: 4,
      defense: 1,
      tier: 1,
      description: 'Criatura das cavernas com armadilhas',
      skillIds: ['basicAttack', 'trap'],
    };
  },
  
  getSkill(skillId) {
    return koboldSkills[skillId] || null;
  },
  
  executeTurn(characters, gameState) {
    if (koboldSkills.trap.condition(characters) && Math.random() < 0.3) {
      const result = koboldSkills.trap.execute({ attack: 4 }, characters);
      if (result) return result;
    }
    return koboldSkills.basicAttack.execute({ attack: 4 }, characters);
  },
  
  checkSpecialAbility(dice, characters) {
    if (koboldSkills.trap.condition(characters)) {
      return {
        name: koboldSkills.trap.name,
        icon: koboldSkills.trap.icon,
        description: 'Pode usar armadilha contra personagem com HP cheio!',
      };
    }
    return null;
  },
};

function findMostDamagedCharacter(characters) {
  const alive = characters.filter(c => c.hp > 0);
  if (alive.length === 0) return null;
  return alive.sort((a, b) => a.hp - b.hp)[0];
}

export default koboldTome;

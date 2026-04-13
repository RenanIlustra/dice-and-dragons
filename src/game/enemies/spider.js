/**
 * Tomo da Aranha Gigante 🕷️
 * 
 * Tier: 2 (Médio)
 * Comportamento: Veneno e teia
 */

const spiderSkills = {
  /**
   * Mordida Venenosa - Dano ao longo do tempo
   */
  venomBite: {
    id: 'venomBite',
    name: 'Mordida Venenosa',
    icon: '☠️',
    description: 'Veneno que causa dano extra',
    condition: () => true,
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      
      const damage = Math.max(1, enemy.attack - 2);
      return { 
        target: target.id, 
        damage, 
        skill: 'venomBite',
        poison: 2, // Dano extra por 2 turnos
      };
    },
  },
  
  /**
   * Teia - Prende personagem (skip turno)
   */
  webTrap: {
    id: 'webTrap',
    name: 'Teia',
    icon: '🕸️',
    description: 'Prende personagem por 1 turno',
    
    condition: () => Math.random() < 0.25, // 25% chance
    
    execute: (enemy, characters) => {
      const target = characters
        .filter(c => c.hp > 0 && !c.webbed)
        .sort(() => Math.random() - 0.5)[0];
      
      if (!target) return null;
      
      return { target: target.id, skill: 'webTrap', webbed: true };
    },
  },
};

const spiderTome = {
  getBase() {
    return {
      id: 'spider',
      name: 'Aranha Gigante',
      icon: '🕷️',
      maxHp: 22,
      attack: 9,
      defense: 3,
      tier: 2,
      description: 'Aranha colossal com veneno mortal',
      skillIds: ['venomBite', 'webTrap'],
    };
  },
  
  getSkill(skillId) {
    return spiderSkills[skillId] || null;
  },
  
  executeTurn(enemyState, characters) {
    // Tenta teia
    if (spiderSkills.webTrap.condition()) {
      const result = spiderSkills.webTrap.execute(enemyState, characters);
      if (result) return result;
    }
    
    // Mordida venenosa
    return spiderSkills.venomBite.execute(enemyState, characters);
  },
  
  checkSpecialAbility(dice, characters) {
    return {
      name: 'Mordida Venenosa',
      icon: '☠️',
      description: 'Veneno causa +2 dano por 2 turnos!',
    };
  },
};

function findMostDamagedCharacter(characters) {
  const alive = characters.filter(c => c.hp > 0);
  if (alive.length === 0) return null;
  return alive.sort((a, b) => a.hp - b.hp)[0];
}

export default spiderTome;

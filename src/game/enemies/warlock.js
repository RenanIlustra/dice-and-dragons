/**
 * Tomo do Bruxo Sombrio 🧙
 * 
 * Tier: 3 (Difícil)
 * Comportamento: Magia negra e maldição
 */

const warlockSkills = {
  /**
   * Raio Sombrio
   */
  darkBolt: {
    id: 'darkBolt',
    name: 'Raio Sombrio',
    icon: '⚡',
    description: 'Projétil de energia sombria',
    condition: () => true,
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      const damage = Math.max(1, enemy.attack - 2);
      return { target: target.id, damage, skill: 'darkBolt' };
    },
  },
  
  /**
   * Maldição - Reduz ataque do personagem
   */
  curse: {
    id: 'curse',
    name: 'Maldição',
    icon: '☠️',
    description: 'Reduz poder de um personagem',
    
    condition: () => Math.random() < 0.3,
    
    execute: (enemy, characters) => {
      const target = characters
        .filter(c => c.hp > 0 && !c.cursed)
        .sort(() => Math.random() - 0.5)[0];
      
      if (!target) return null;
      
      return { target: target.id, skill: 'curse', cursed: true, duration: 2 };
    },
  },
};

const warlockTome = {
  getBase() {
    return {
      id: 'warlock',
      name: 'Bruxo Sombrio',
      icon: '🧙',
      maxHp: 40,
      attack: 15,
      defense: 4,
      tier: 3,
      description: 'Mestre das artes sombrias e maldições',
      skillIds: ['darkBolt', 'curse'],
    };
  },
  
  getSkill(skillId) {
    return warlockSkills[skillId] || null;
  },
  
  executeTurn(enemyState, characters) {
    // Tenta maldição
    if (warlockSkills.curse.condition()) {
      const result = warlockSkills.curse.execute(enemyState, characters);
      if (result) return result;
    }
    
    return warlockSkills.darkBolt.execute(enemyState, characters);
  },
  
  checkSpecialAbility(dice, characters) {
    return {
      name: 'Maldição',
      icon: '☠️',
      description: 'Pode amaldiçoar personagem, reduzindo poder por 2 turnos!',
    };
  },
};

function findMostDamagedCharacter(characters) {
  const alive = characters.filter(c => c.hp > 0);
  if (alive.length === 0) return null;
  return alive.sort((a, b) => a.hp - b.hp)[0];
}

export default warlockTome;

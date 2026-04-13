/**
 * Tomo do Ogro 👤
 * 
 * Tier: 3 (Difícil)
 * Comportamento: Ataques em área e stun
 */

const ogreSkills = {
  /**
   * Golpe Devastador
   */
  devastatingBlow: {
    id: 'devastatingBlow',
    name: 'Golpe Devastador',
    icon: '💥',
    description: 'Ataque massivo em um alvo',
    condition: () => true,
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      const damage = Math.max(1, enemy.attack - 2);
      return { target: target.id, damage, skill: 'devastatingBlow' };
    },
  },
  
  /**
   * Pisoteio - Dano em todos os personagens
   */
  stomp: {
    id: 'stomp',
    name: 'Pisoteio',
    icon: '🦶',
    description: 'Dano em todos os personagens',
    
    condition: () => Math.random() < 0.2,
    
    execute: (enemy, characters) => {
      const damage = Math.max(1, Math.floor(enemy.attack * 0.6) - 2);
      const targets = characters.filter(c => c.hp > 0).map(c => c.id);
      
      return { targets, damage, skill: 'stomp', aoe: true };
    },
  },
};

const ogreTome = {
  getBase() {
    return {
      id: 'ogre',
      name: 'Ogro',
      icon: '👤',
      maxHp: 45,
      attack: 14,
      defense: 5,
      tier: 3,
      description: 'Colosso que causa dano em área',
      skillIds: ['devastatingBlow', 'stomp'],
    };
  },
  
  getSkill(skillId) {
    return ogreSkills[skillId] || null;
  },
  
  executeTurn(enemyState, characters) {
    // Tenta pisoteio
    if (ogreSkills.stomp.condition()) {
      return ogreSkills.stomp.execute(enemyState, characters);
    }
    
    return ogreSkills.devastatingBlow.execute(enemyState, characters);
  },
  
  checkSpecialAbility(dice, characters) {
    return {
      name: 'Pisoteio',
      icon: '🦶',
      description: '20% chance de causar dano em TODOS os personagens!',
    };
  },
};

function findMostDamagedCharacter(characters) {
  const alive = characters.filter(c => c.hp > 0);
  if (alive.length === 0) return null;
  return alive.sort((a, b) => a.hp - b.hp)[0];
}

export default ogreTome;

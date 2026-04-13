/**
 * Tomo do Goblin 👺
 * 
 * Tier: 1 (Fácil)
 * Comportamento: Ataque rápido e imprevisível
 */

// ============================================
// HABILIDADES DO GOBLIN
// ============================================

const goblinSkills = {
  /**
   * Ataque Básico - Sempre disponível
   * Dano = attack stat
   */
  basicAttack: {
    id: 'basicAttack',
    name: 'Ataque Rápido',
    icon: '🗡️',
    description: 'Ataque rápido com adaga',
    
    // Sempre disponível
    condition: () => true,
    
    // Dano base
    execute: (enemy, characters) => {
      const target = findMostDamagedCharacter(characters);
      if (!target) return null;
      
      const damage = Math.max(1, enemy.attack - 2);
      return { target: target.id, damage, skill: 'basicAttack' };
    },
  },
  
  /**
   * Ataque Furtivo - 20% chance quando personagem tem HP baixo
   * Dano = attack × 1.5
   */
  sneakAttack: {
    id: 'sneakAttack',
    name: 'Ataque Furtivo',
    icon: '🌑',
    description: 'Ataca personagem ferido com bônus',
    
    condition: (characters) => {
      return characters.some(c => c.hp > 0 && c.hp < c.maxHp * 0.4);
    },
    
    execute: (enemy, characters) => {
      const wounded = characters
        .filter(c => c.hp > 0 && c.hp < c.maxHp * 0.4)
        .sort((a, b) => a.hp - b.hp)[0];
      
      if (!wounded) return null;
      
      const damage = Math.max(1, Math.floor(enemy.attack * 1.5) - 2);
      return { target: wounded.id, damage, skill: 'sneakAttack' };
    },
  },
};

// ============================================
// TOMO DO GOBLIN
// ============================================

const goblinTome = {
  getBase() {
    return {
      id: 'goblin',
      name: 'Goblin',
      icon: '👺',
      maxHp: 15,
      attack: 5,
      defense: 2,
      tier: 1,
      description: 'Criatura rápida e traiçoeira',
      skillIds: ['basicAttack', 'sneakAttack'],
    };
  },
  
  getSkill(skillId) {
    return goblinSkills[skillId] || null;
  },
  
  /**
   * Executa turno do inimigo
   */
  executeTurn(characters, gameState) {
    // Tenta habilidade especial primeiro
    const special = goblinSkills.sneakAttack.condition(characters);
    
    if (special && Math.random() < 0.4) {
      const result = goblinSkills.sneakAttack.execute(
        { attack: 5 },
        characters
      );
      if (result) return result;
    }
    
    // Fallback: ataque básico
    return goblinSkills.basicAttack.execute(
      { attack: 5 },
      characters
    );
  },
  
  /**
   * Verifica habilidade especial (para display na UI)
   */
  checkSpecialAbility(dice, characters) {
    if (goblinSkills.sneakAttack.condition(characters)) {
      return {
        name: goblinSkills.sneakAttack.name,
        icon: goblinSkills.sneakAttack.icon,
        description: 'Pode atacar personagem ferido com dano aumentado!',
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

export default goblinTome;

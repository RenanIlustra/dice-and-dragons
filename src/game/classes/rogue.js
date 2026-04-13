/**
 * Tomo do Ladino 🗡️
 * 
 * Especialidade: Ataque furtivo com dados únicos
 * O Ladino prospera na imprevisibilidade - nenhum dado pode ser igual.
 */

// ============================================
// HABILIDADES DO LADINO
// ============================================

const rogueSkills = {
  /**
   * Ataque Furtivo - Todos os dados diferentes
   * Dano = soma de todos × 2.5
   */
  sneakAttack: {
    id: 'sneakAttack',
    name: 'Ataque Furtivo',
    icon: '🗡️',
    description: 'Ataque crítico com dados únicos',
    
    // Condição: todos os 5 dados diferentes
    condition: (dice) => {
      return new Set(dice).size === dice.length && dice.length === 5;
    },
    
    // Fórmula de dano
    damageFormula: (dice) => {
      if (new Set(dice).size !== 5) return 0;
      
      const sum = dice.reduce((a, b) => a + b, 0);
      return Math.floor(sum * 2.5);
    },
  },
  
  /**
   * Golpe nas Sombras - 4 dados diferentes (quase único)
   * Dano = soma dos únicos × 1.5
   */
  shadowStrike: {
    id: 'shadowStrike',
    name: 'Golpe nas Sombras',
    icon: '🌑',
    description: 'Ataque furtivo parcial',
    
    // Condição: 4+ dados diferentes
    condition: (dice) => {
      return new Set(dice).size >= 4;
    },
    
    // Fórmula de dano
    damageFormula: (dice) => {
      const unique = [...new Set(dice)];
      if (unique.length < 4) return 0;
      
      const sum = unique.reduce((a, b) => a + b, 0);
      return Math.floor(sum * 1.5);
    },
  },
};

// ============================================
// TOMO DO LADINO
// ============================================

const rogueTome = {
  getClass() {
    return {
      id: 'rogue',
      name: 'Ladino',
      icon: '🗡️',
      maxHp: 40,
      class: 'rogue',
      color: 'purple',
      description: 'Ataque furtivo com dados únicos',
      skillIds: ['sneakAttack', 'shadowStrike'],
    };
  },
  
  getSkill(skillId) {
    return rogueSkills[skillId] || null;
  },
  
  detectCombos(dice) {
    const combos = [];
    
    for (const [skillId, skill] of Object.entries(rogueSkills)) {
      if (skill.condition(dice)) {
        combos.push({
          type: skillId,
          classId: 'rogue',
          className: 'Ladino',
          classIcon: '🗡️',
          skillName: skill.name,
          skillIcon: skill.icon,
          description: skill.description,
          damage: skill.damageFormula(dice),
          isHeal: false,
        });
      }
    }
    
    return combos;
  },
};

export default rogueTome;

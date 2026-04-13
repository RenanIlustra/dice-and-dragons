/**
 * Tomo do Mago 🔮
 * 
 * Especialidade: Magia elemental com sequências
 * O Mago canaliza o poder arcano através de padrões numéricos consecutivos.
 */

// ============================================
// HABILIDADES DO MAGO
// ============================================

const mageSkills = {
  /**
   * Feitiço Arcano - 3+ dados consecutivos
   * Dano = soma da sequência × 3
   */
  arcaneSpell: {
    id: 'arcaneSpell',
    name: 'Feitiço Arcano',
    icon: '🔮',
    description: 'Magia com sequência numérica',
    
    // Condição: 3+ números consecutivos
    condition: (dice) => {
      const sorted = [...new Set(dice)].sort((a, b) => a - b);
      if (sorted.length < 3) return false;
      
      let longest = 1;
      let current = 1;
      
      for (let i = 1; i < sorted.length; i++) {
        if (sorted[i] === sorted[i - 1] + 1) {
          current++;
          longest = Math.max(longest, current);
        } else {
          current = 1;
        }
      }
      
      return longest >= 3;
    },
    
    // Fórmula de dano
    damageFormula: (dice) => {
      const sorted = [...new Set(dice)].sort((a, b) => a - b);
      
      let longest = [];
      let current = [sorted[0]];
      
      for (let i = 1; i < sorted.length; i++) {
        if (sorted[i] === sorted[i - 1] + 1) {
          current.push(sorted[i]);
        } else {
          if (current.length > longest.length) longest = [...current];
          current = [sorted[i]];
        }
      }
      if (current.length > longest.length) longest = [...current];
      
      if (longest.length >= 3) {
        const sum = longest.reduce((a, b) => a + b, 0);
        return sum * 3;
      }
      
      return 0;
    },
  },
  
  /**
   * Feitiço Supremo - 5 dados consecutivos (1-2-3-4-5 ou 2-3-4-5-6)
   * Dano = soma × 5
   */
  supremeSpell: {
    id: 'supremeSpell',
    name: 'Feitiço Supremo',
    icon: '✨',
    description: 'Poder arcano máximo - sequência perfeita',
    
    // Condição: 5 dados consecutivos (sequência máxima possível com 5 dados)
    condition: (dice) => {
      const sorted = [...new Set(dice)].sort((a, b) => a - b);
      if (sorted.length < 5) return false;
      
      // Check if there's a sequence of 5
      for (let i = 0; i <= sorted.length - 5; i++) {
        if (sorted[i + 4] - sorted[i] === 4) {
          let isSequence = true;
          for (let j = 1; j < 5; j++) {
            if (sorted[i + j] !== sorted[i] + j) {
              isSequence = false;
              break;
            }
          }
          if (isSequence) return true;
        }
      }
      
      return false;
    },
    
    // Fórmula de dano
    damageFormula: (dice) => {
      const sorted = [...new Set(dice)].sort((a, b) => a - b);
      
      for (let i = 0; i <= sorted.length - 5; i++) {
        if (sorted[i + 4] - sorted[i] === 4) {
          let isSequence = true;
          const sequence = [sorted[i]];
          for (let j = 1; j < 5; j++) {
            if (sorted[i + j] !== sorted[i] + j) {
              isSequence = false;
              break;
            }
            sequence.push(sorted[i + j]);
          }
          if (isSequence) {
            const sum = sequence.reduce((a, b) => a + b, 0);
            return sum * 5;
          }
        }
      }
      
      return 0;
    },
  },
};

// ============================================
// TOMO DO MAGO
// ============================================

const mageTome = {
  getClass() {
    return {
      id: 'mage',
      name: 'Mago',
      icon: '🔮',
      maxHp: 35,
      class: 'mage',
      color: 'blue',
      description: 'Magia elemental com sequências',
      skillIds: ['arcaneSpell', 'supremeSpell'],
    };
  },
  
  getSkill(skillId) {
    return mageSkills[skillId] || null;
  },
  
  detectCombos(dice) {
    const combos = [];
    
    for (const [skillId, skill] of Object.entries(mageSkills)) {
      if (skill.condition(dice)) {
        combos.push({
          type: skillId,
          classId: 'mage',
          className: 'Mago',
          classIcon: '🔮',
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

export default mageTome;

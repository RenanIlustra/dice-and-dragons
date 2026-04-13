/**
 * Tomo do Clérigo ✨
 * 
 * Especialidade: Cura divina e dano sagrado com triplas
 * O Clérigo canaliza energia divina para curar aliados ou punir inimigos.
 */

import { getCounts } from './utils.js';

// ============================================
// HABILIDADES DO CLÉRIGO
// ============================================

const clericSkills = {
  /**
   * Cura Divina - 3 dados iguais
   * Cura = valor da tripla × 3
   */
  divineHeal: {
    id: 'divineHeal',
    name: 'Cura Divina',
    icon: '💚',
    description: 'Restaura HP de um aliado',
    
    // Condição: 3 dados iguais
    condition: (dice) => {
      const counts = getCounts(dice);
      return Object.values(counts).some(count => count >= 3);
    },
    
    // Fórmula de cura
    healFormula: (dice) => {
      const counts = getCounts(dice);
      
      for (const [value, count] of Object.entries(counts)) {
        if (count >= 3) {
          return parseInt(value) * 3;
        }
      }
      
      return 0;
    },
  },
  
  /**
   * Golpe Sagrado - 3 dados iguais
   * Dano = valor da tripla × 4
   */
  holyStrike: {
    id: 'holyStrike',
    name: 'Golpe Sagrado',
    icon: '⚡',
    description: 'Dano divino com poder da fé',
    
    // Condição: 3 dados iguais
    condition: (dice) => {
      const counts = getCounts(dice);
      return Object.values(counts).some(count => count >= 3);
    },
    
    // Fórmula de dano
    damageFormula: (dice) => {
      const counts = getCounts(dice);
      
      for (const [value, count] of Object.entries(counts)) {
        if (count >= 3) {
          return parseInt(value) * 4;
        }
      }
      
      return 0;
    },
  },
};

// ============================================
// TOMO DO CLÉRIGO
// ============================================

const clericTome = {
  getClass() {
    return {
      id: 'cleric',
      name: 'Clérigo',
      icon: '✨',
      maxHp: 45,
      class: 'cleric',
      color: 'gold',
      description: 'Cura divina e dano sagrado',
      skillIds: ['divineHeal', 'holyStrike'],
    };
  },
  
  getSkill(skillId) {
    return clericSkills[skillId] || null;
  },
  
  detectCombos(dice) {
    const combos = [];
    
    for (const [skillId, skill] of Object.entries(clericSkills)) {
      if (skill.condition(dice)) {
        combos.push({
          type: skillId,
          classId: 'cleric',
          className: 'Clérigo',
          classIcon: '✨',
          skillName: skill.name,
          skillIcon: skill.icon,
          description: skill.description,
          damage: skill.damageFormula ? skill.damageFormula(dice) : 0,
          healAmount: skill.healFormula ? skill.healFormula(dice) : 0,
          isHeal: skillId === 'divineHeal',
        });
      }
    }
    
    return combos;
  },
};

export default clericTome;

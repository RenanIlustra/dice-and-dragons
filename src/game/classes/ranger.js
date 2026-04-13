/**
 * Tomo do Ranger 🏹
 * 
 * Especialidade: Ataque à distância com combinações de par e ímpar
 * O Ranger usa precisão e estratégia, combinando pares com números ímpares.
 */

import { getCounts } from './utils.js';

// ============================================
// HABILIDADES DO RANGER
// ============================================

const rangerSkills = {
  /**
   * Tiro Certeiro - Pares + pelo menos 1 ímpar
   * Dano = soma dos pares + (maior ímpar × 2)
   */
  sureShot: {
    id: 'sureShot',
    name: 'Tiro Certeiro',
    icon: '🏹',
    description: 'Ataque preciso com par e ímpar',
    
    // Condição: pelo menos 1 par e 1 ímpar
    condition: (dice) => {
      const counts = getCounts(dice);
      const hasPair = Object.values(counts).some(count => count >= 2);
      const hasOdd = dice.some(d => d % 2 !== 0);
      
      return hasPair && hasOdd;
    },
    
    // Fórmula de dano
    damageFormula: (dice) => {
      const counts = getCounts(dice);
      
      // Soma dos valores que têm par
      let pairSum = 0;
      for (const [value, count] of Object.entries(counts)) {
        if (count >= 2) {
          pairSum += parseInt(value) * count;
        }
      }
      
      // Maior ímpar
      const odds = dice.filter(d => d % 2 !== 0);
      const maxOdd = odds.length > 0 ? Math.max(...odds) : 0;
      
      return pairSum + (maxOdd * 2);
    },
  },
  
  /**
   * Chuva de Flechas - 2+ pares
   * Dano = soma de todos os pares × 2
   */
  arrowRain: {
    id: 'arrowRain',
    name: 'Chuva de Flechas',
    icon: '🌧️',
    description: 'Múltiplos ataques com pares duplos',
    
    // Condição: 2+ pares diferentes
    condition: (dice) => {
      const counts = getCounts(dice);
      const pairCount = Object.values(counts).filter(count => count >= 2).length;
      return pairCount >= 2;
    },
    
    // Fórmula de dano
    damageFormula: (dice) => {
      const counts = getCounts(dice);
      
      let totalPairSum = 0;
      for (const [value, count] of Object.entries(counts)) {
        if (count >= 2) {
          totalPairSum += parseInt(value) * count;
        }
      }
      
      return totalPairSum * 2;
    },
  },
};

// ============================================
// TOMO DO RANGER
// ============================================

const rangerTome = {
  getClass() {
    return {
      id: 'ranger',
      name: 'Ranger',
      icon: '🏹',
      maxHp: 42,
      class: 'ranger',
      color: 'green',
      description: 'Precisão com combinações par/ímpar',
      skillIds: ['sureShot', 'arrowRain'],
    };
  },
  
  getSkill(skillId) {
    return rangerSkills[skillId] || null;
  },
  
  detectCombos(dice) {
    const combos = [];
    
    for (const [skillId, skill] of Object.entries(rangerSkills)) {
      if (skill.condition(dice)) {
        combos.push({
          type: skillId,
          classId: 'ranger',
          className: 'Ranger',
          classIcon: '🏹',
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

export default rangerTome;

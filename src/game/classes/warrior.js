/**
 * Tomo do Guerreiro ⚔️
 * 
 * Especialidade: Ataque direto com dados repetidos
 * O Guerreiro domina a força bruta - quanto mais dados iguais, mais devastador.
 */

import { getCounts } from './utils.js';

// ============================================
// HABILIDADES DO GUERREIRO
// ============================================

const warriorSkills = {
  /**
   * Ataque de Par - 2+ dados iguais
   * Dano = valor do dado × quantidade × 2
   */
  pairAttack: {
    id: 'pairAttack',
    name: 'Ataque de Par',
    icon: '⚔️',
    description: 'Ataque com dados gêmeos',
    
    // Condição: pelo menos 2 dados iguais
    condition: (dice) => {
      const counts = getCounts(dice);
      return Object.values(counts).some(count => count >= 2);
    },
    
    // Fórmula de dano
    damageFormula: (dice) => {
      const counts = getCounts(dice);
      let maxDamage = 0;
      
      for (const [value, count] of Object.entries(counts)) {
        if (count >= 2) {
          const damage = parseInt(value) * count * 2;
          maxDamage = Math.max(maxDamage, damage);
        }
      }
      
      return maxDamage;
    },
  },
  
  /**
   * Ataque Quádruplo - 4 dados iguais
   * Dano = valor do dado × 8 (ultra ataque)
   */
  quadAttack: {
    id: 'quadAttack',
    name: 'Ataque Quádruplo',
    icon: '💥',
    description: 'Golpe devastador com 4 dados iguais',
    
    // Condição: 4 dados iguais
    condition: (dice) => {
      const counts = getCounts(dice);
      return Object.values(counts).some(count => count >= 4);
    },
    
    // Fórmula de dano (dobro do par)
    damageFormula: (dice) => {
      const counts = getCounts(dice);
      
      for (const [value, count] of Object.entries(counts)) {
        if (count >= 4) {
          return parseInt(value) * 8;
        }
      }
      
      return 0;
    },
  },
};

// ============================================
// TOMO DO GUERREIRO
// ============================================

const warriorTome = {
  /**
   * Retorna informações base da classe
   */
  getClass() {
    return {
      id: 'warrior',
      name: 'Guerreiro',
      icon: '⚔️',
      maxHp: 50,
      class: 'warrior',
      color: 'red',
      description: 'Força bruta com dados repetidos',
      skillIds: ['pairAttack', 'quadAttack'],
    };
  },
  
  /**
   * Retorna uma habilidade específica
   */
  getSkill(skillId) {
    return warriorSkills[skillId] || null;
  },
  
  /**
   * Detecta quais habilidades estão ativas com os dados atuais
   */
  detectCombos(dice) {
    const combos = [];
    
    for (const [skillId, skill] of Object.entries(warriorSkills)) {
      if (skill.condition(dice)) {
        combos.push({
          type: skillId,
          classId: 'warrior',
          className: 'Guerreiro',
          classIcon: '⚔️',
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

export default warriorTome;

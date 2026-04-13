/**
 * Sistema de Tomos de Habilidades
 * 
 * Cada classe possui seu próprio Tomo que define:
 * - Informações base da classe (HP, ícone, cor)
 * - Habilidades com suas condições de ativação e fórmulas
 * 
 * Para adicionar uma nova classe: crie um arquivo em /classes/ e registre aqui.
 * Para adicionar habilidades a uma classe: edite o Tomo correspondente.
 */

import warriorTome from './classes/warrior.js';
import mageTome from './classes/mage.js';
import rogueTome from './classes/rogue.js';
import clericTome from './classes/cleric.js';
import rangerTome from './classes/ranger.js';

/**
 * Registro de todas as classes disponíveis
 * Para adicionar nova classe: import + adicione aqui
 */
export const CLASS_TOMES = {
  warrior: warriorTome,
  mage: mageTome,
  rogue: rogueTome,
  cleric: clericTome,
  ranger: rangerTome,
};

/**
 * Retorna todas as classes como array serializável
 */
export function getAllClasses() {
  return Object.values(CLASS_TOMES).map(tome => tome.getClass());
}

/**
 * Retorna uma classe específica pelo ID
 */
export function getClassById(id) {
  const tome = CLASS_TOMES[id];
  return tome ? tome.getClass() : null;
}

/**
 * Retorna uma habilidade específica de uma classe
 */
export function getSkillById(classId, skillId) {
  const tome = CLASS_TOMES[classId];
  return tome ? tome.getSkill(skillId) : null;
}

/**
 * Detecta combinações ativas nos dados para TODAS as classes
 * Retorna array de combos disponíveis
 */
export function detectAllCombos(dice) {
  const combos = [];
  
  for (const [classId, tome] of Object.entries(CLASS_TOMES)) {
    const classCombos = tome.detectCombos(dice);
    combos.push(...classCombos);
  }
  
  return combos;
}

/**
 * Calcula dano de uma habilidade
 */
export function calculateSkillDamage(classId, skillId, dice) {
  const tome = CLASS_TOMES[classId];
  if (!tome) return 0;
  
  const skill = tome.getSkill(skillId);
  if (!skill || !skill.damageFormula) return 0;
  
  return skill.damageFormula(dice);
}

/**
 * Calcula cura de uma habilidade
 */
export function calculateSkillHeal(classId, skillId, dice) {
  const tome = CLASS_TOMES[classId];
  if (!tome) return 0;
  
  const skill = tome.getSkill(skillId);
  if (!skill || !skill.healFormula) return 0;
  
  return skill.healFormula(dice);
}

/**
 * Fábrica de estado inicial de um personagem
 */
export function createCharacterState(classId) {
  const tome = CLASS_TOMES[classId];
  if (!tome) return null;
  
  const base = tome.getClass();
  return {
    id: base.id,
    name: base.name,
    icon: base.icon,
    hp: base.maxHp,
    maxHp: base.maxHp,
    class: base.class,
    color: base.color,
    description: base.description,
    skillIds: base.skillIds,
  };
}

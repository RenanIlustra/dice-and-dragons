/**
 * Utilitários compartilhados para os Tomos de Habilidades
 */

/**
 * Conta a frequência de cada valor nos dados
 * @param {number[]} dice - Array de valores dos dados
 * @returns {Object} Mapa de valor -> contagem
 */
export function getCounts(dice) {
  return dice.reduce((acc, d) => {
    acc[d] = (acc[d] || 0) + 1;
    return acc;
  }, {});
}

/**
 * Encontra a maior sequência consecutiva
 * @param {number[]} dice - Array de valores dos dados
 * @returns {number[]|null} A maior sequência ou null
 */
export function findLongestSequence(dice) {
  const sorted = [...new Set(dice)].sort((a, b) => a - b);
  if (sorted.length < 3) return null;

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

  return longest.length >= 3 ? longest : null;
}

/**
 * Verifica se todos os dados são únicos
 */
export function hasAllUnique(dice) {
  return new Set(dice).size === dice.length;
}

/**
 * Encontra o maior valor que aparece N vezes
 */
export function findMaxWithCount(dice, minCount) {
  const counts = getCounts(dice);
  let maxValue = 0;
  
  for (const [value, count] of Object.entries(counts)) {
    if (count >= minCount) {
      maxValue = Math.max(maxValue, parseInt(value));
    }
  }
  
  return maxValue > 0 ? maxValue : null;
}

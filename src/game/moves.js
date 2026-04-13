import { getAvailableCombos, getEnemyForWave, createEnemyState } from './constants.js';
import { executeEnemyTurn } from './enemies/index.js';

// Roll 5 dice
export function rollDice({ G, ctx }) {
  const newDice = G.dice.map((_, i) => {
    if (G.diceLocked[i]) return G.dice[i];
    return Math.floor(Math.random() * 6) + 1;
  });

  // Usa o sistema de Tomos para detectar combos
  const combos = getAvailableCombos(newDice);

  return {
    ...G,
    dice: newDice,
    availableCombos: combos,
    phase: 'select',
    rollCount: G.rollCount + 1,
  };
}

// Toggle dice lock
export function toggleDiceLock({ G, ctx }, index) {
  if (G.phase !== 'select' || G.rollCount >= 2) return G;

  const newLocked = [...G.diceLocked];
  newLocked[index] = !newLocked[index];

  return {
    ...G,
    diceLocked: newLocked,
  };
}

// Select character
export function selectCharacter({ G, ctx }, charId) {
  const character = G.characters.find(c => c.id === charId);
  if (!character) return G;

  // Check if character has a valid combo
  const validCombos = G.availableCombos.filter(c => c.classId === charId);
  if (validCombos.length === 0) return G;

  return {
    ...G,
    selectedCharacter: charId,
    availableActions: validCombos.map(c => c.type),
    phase: 'action',
  };
}

// Select action
export function selectAction({ G, ctx }, actionType) {
  if (!G.selectedCharacter) return G;

  return {
    ...G,
    selectedAction: actionType,
    phase: 'resolve',
  };
}

// Execute attack
export function executeAttack({ G, ctx }) {
  const character = G.characters.find(c => c.id === G.selectedCharacter);
  if (!character) return G;

  const combo = G.availableCombos.find(c => c.type === G.selectedAction && c.classId === G.selectedCharacter);
  if (!combo) return G;

  const rawDamage = combo.damage;
  const damage = Math.max(1, rawDamage - G.currentEnemy.defense);

  const newEnemyHp = Math.max(0, G.currentEnemy.hp - damage);
  const battleLog = [
    ...G.battleLog,
    {
      type: 'damage',
      text: `${combo.classIcon} ${combo.skillName}! Causa ${damage} de dano!`,
      timestamp: Date.now(),
    },
  ];

  // Check if enemy defeated
  if (newEnemyHp <= 0) {
    const wave = G.wave + 1;
    const nextEnemy = getEnemyForWave(wave);
    const score = G.score + G.currentEnemy.maxHp + damage * 2;

    const nextEnemyState = createEnemyState(nextEnemy.id);

    return {
      ...G,
      currentEnemy: nextEnemyState,
      wave,
      score,
      battleLog: [...battleLog, { type: 'info', text: `🎉 ${G.currentEnemy.name} foi derrotado!`, timestamp: Date.now() }],
      phase: 'roll',
      selectedCharacter: null,
      selectedAction: null,
      availableActions: [],
      dice: [0, 0, 0, 0, 0],
      diceLocked: [false, false, false, false, false],
      rollCount: 0,
      availableCombos: [],
      gameOver: false,
      victory: false,
    };
  }

  return {
    ...G,
    currentEnemy: { ...G.currentEnemy, hp: newEnemyHp },
    score: G.score + damage,
    battleLog,
    phase: 'enemyTurn',
    selectedCharacter: null,
    selectedAction: null,
    availableActions: [],
  };
}

// Execute heal
export function executeHeal({ G, ctx }) {
  const character = G.characters.find(c => c.id === G.selectedCharacter);
  if (!character) return G;

  const combo = G.availableCombos.find(c => c.type === G.selectedAction && c.classId === G.selectedCharacter);
  if (!combo) return G;

  const healAmount = combo.healAmount;

  // Heal the selected character
  const characters = G.characters.map(c => {
    if (c.id === character.id) {
      return { ...c, hp: Math.min(c.maxHp, c.hp + healAmount) };
    }
    return c;
  });

  const battleLog = [
    ...G.battleLog,
    {
      type: 'heal',
      text: `${combo.classIcon} ${combo.skillName}! Cura ${healAmount} HP!`,
      timestamp: Date.now(),
    },
  ];

  return {
    ...G,
    characters,
    score: G.score + healAmount,
    battleLog,
    phase: 'enemyTurn',
    selectedCharacter: null,
    selectedAction: null,
    availableActions: [],
  };
}

// Enemy turn - enemy attacks using Bestiary system
export function enemyTurn({ G, ctx }) {
  const enemy = G.currentEnemy;

  // Usa o Bestiário para executar turno do inimigo
  const result = executeEnemyTurn(enemy, G.characters, {
    wave: G.wave,
    score: G.score,
    dice: G.dice,
  });

  if (!result || !result.target) {
    // No valid target, skip to next phase
    return {
      ...G,
      phase: 'roll',
      dice: [0, 0, 0, 0, 0],
      diceLocked: [false, false, false, false, false],
      rollCount: 0,
      availableCombos: [],
    };
  }

  // Calculate damage based on skill type
  let damage = result.damage;
  let skillName = result.skill;
  let targetId = result.target;

  // Handle special skill types
  if (skillName === 'heal' || skillName === 'regeneration') {
    // Enemy heals itself
    const healAmount = result.healAmount || 0;
    const newEnemyHp = Math.min(enemy.maxHp, enemy.hp + healAmount);
    return {
      ...G,
      currentEnemy: { ...enemy, hp: newEnemyHp },
      battleLog: [
        ...G.battleLog,
        {
          type: 'heal',
          text: `${enemy.icon} ${enemy.name} regenera ${healAmount} HP!`,
          timestamp: Date.now(),
        },
      ],
      phase: 'roll',
      dice: [0, 0, 0, 0, 0],
      diceLocked: [false, false, false, false, false],
      rollCount: 0,
      availableCombos: [],
    };
  }

  if (skillName === 'aoe' || skillName === 'fireBreath' || skillName === 'arcaneStorm') {
    // AOE damage to all alive characters
    const aoeDamage = result.damage;
    const updatedCharacters = G.characters.map(c => {
      if (c.hp > 0) {
        const finalDamage = Math.max(1, aoeDamage - Math.floor(enemy.defense / 2));
        return { ...c, hp: Math.max(0, c.hp - finalDamage) };
      }
      return c;
    });

    const battleLog = [
      ...G.battleLog,
      {
        type: 'damage',
        text: `${enemy.icon} ${result.skillName || 'Ataque em Área'}! Causa ${aoeDamage} de dano a todos!`,
        timestamp: Date.now(),
      },
    ];

    const anyAlive = updatedCharacters.some(c => c.hp > 0);

    if (!anyAlive) {
      return {
        ...G,
        characters: updatedCharacters,
        battleLog: [...battleLog, { type: 'info', text: '💀 Todos os personagens caíram!', timestamp: Date.now() }],
        gameOver: true,
        victory: false,
        phase: 'gameOver',
      };
    }

    // Check wave limit
    if (G.wave >= 12) {
      return {
        ...G,
        characters: updatedCharacters,
        battleLog: [...battleLog, { type: 'info', text: '🏆 Você venceu todas as ondas!', timestamp: Date.now() }],
        gameOver: true,
        victory: true,
        phase: 'victory',
      };
    }

    return {
      ...G,
      characters: updatedCharacters,
      battleLog,
      phase: 'roll',
      dice: [0, 0, 0, 0, 0],
      diceLocked: [false, false, false, false, false],
      rollCount: 0,
      availableCombos: [],
    };
  }

  // Single target attack
  const target = G.characters.find(c => c.id === targetId);
  if (!target || target.hp <= 0) {
    // Target invalid, find new target
    const aliveChars = G.characters.filter(c => c.hp > 0);
    if (aliveChars.length === 0) {
      return {
        ...G,
        gameOver: true,
        victory: false,
        phase: 'gameOver',
        battleLog: [...G.battleLog, { type: 'info', text: '💀 Todos os personagens caíram!', timestamp: Date.now() }],
      };
    }
    // Attack first alive character
    const newTarget = aliveChars[0];
    const finalDamage = Math.max(1, damage - Math.floor(enemy.defense / 2));
    const newHp = Math.max(0, newTarget.hp - finalDamage);
    
    const updatedCharacters = G.characters.map(c =>
      c.id === newTarget.id ? { ...c, hp: newHp } : c
    );

    const battleLog = [
      ...G.battleLog,
      {
        type: 'damage',
        text: `${enemy.icon} ${result.skillName || 'Ataque'} em ${newTarget.icon} ${newTarget.name}: ${finalDamage} de dano!`,
        timestamp: Date.now(),
      },
    ];

    return handlePostAttack(G, updatedCharacters, battleLog);
  }

  // Apply damage to target
  const finalDamage = Math.max(1, damage - Math.floor(enemy.defense / 2));
  const newHp = Math.max(0, target.hp - finalDamage);

  const updatedCharacters = G.characters.map(c =>
    c.id === target.id ? { ...c, hp: newHp } : c
  );

  // Get skill display name
  const skillDisplayName = result.skillName || enemy.name;

  const battleLog = [
    ...G.battleLog,
    {
      type: 'damage',
      text: `${enemy.icon} ${skillDisplayName} em ${target.icon} ${target.name}: ${finalDamage} de dano!`,
      timestamp: Date.now(),
    },
  ];

  return handlePostAttack(G, updatedCharacters, battleLog);
}

// Helper function to handle post-attack game state
function handlePostAttack(G, updatedCharacters, battleLog) {
  const anyAlive = updatedCharacters.some(c => c.hp > 0);

  if (!anyAlive) {
    return {
      ...G,
      characters: updatedCharacters,
      battleLog: [...battleLog, { type: 'info', text: '💀 Todos os personagens caíram!', timestamp: Date.now() }],
      gameOver: true,
      victory: false,
      phase: 'gameOver',
    };
  }

  // Check wave limit (win condition)
  if (G.wave >= 12) {
    return {
      ...G,
      characters: updatedCharacters,
      battleLog: [...battleLog, { type: 'info', text: '🏆 Você venceu todas as ondas!', timestamp: Date.now() }],
      gameOver: true,
      victory: true,
      phase: 'victory',
    };
  }

  return {
    ...G,
    characters: updatedCharacters,
    battleLog,
    phase: 'roll',
    dice: [0, 0, 0, 0, 0],
    diceLocked: [false, false, false, false, false],
    rollCount: 0,
    availableCombos: [],
  };
}

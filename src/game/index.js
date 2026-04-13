import { ENEMIES, getCharacters } from './constants.js';
import { createCharacterState } from './skill-tomes.js';
import {
  rollDice,
  toggleDiceLock,
  selectCharacter,
  selectAction,
  executeAttack,
  executeHeal,
  enemyTurn,
} from './moves.js';

const DiceGame = {
  name: 'dice-dragons',

  setup: (ctx, setupData, selectedClass) => {
    const firstEnemy = createEnemyState(ENEMIES[0].id);
    
    // Cria estado de cada personagem usando o Tomo
    // Se selectedClass for fornecido, cria apenas esse personagem
    let characters;
    if (selectedClass) {
      characters = [createCharacterState(selectedClass)];
    } else {
      // Fallback: cria todos os personagens (comportamento antigo)
      characters = getCharacters().map(c => createCharacterState(c.id));
    }

    return {
      dice: [0, 0, 0, 0, 0],
      diceLocked: [false, false, false, false, false],
      rollCount: 0,
      characters,
      currentEnemy: firstEnemy,
      wave: 1,
      score: 0,
      phase: 'roll',
      selectedCharacter: selectedClass || null,
      selectedAction: null,
      availableCombos: [],
      availableActions: [],
      battleLog: [
        { type: 'info', text: `⚔️ ${firstEnemy.name} aparece! Prepare-se para a batalha!`, timestamp: Date.now() },
      ],
      gameOver: false,
      victory: false,
    };
  },

  moves: {
    rollDice,
    toggleDiceLock,
    selectCharacter,
    selectAction,
    executeAttack,
    executeHeal,
    enemyTurn,
  },

  turn: {
    active: { playerID: '0' },
  },

  endIf: ({ G }) => {
    if (G.gameOver) {
      return G.victory ? { winner: '0' } : { loser: '0' };
    }
  },
};

export default DiceGame;

import React from 'react';
import DiceTray from '../components/DiceTray';
import CharacterRoster from '../components/CharacterRoster';
import EnemyDisplay from '../components/EnemyDisplay';
import ComboPanel from '../components/ComboPanel';
import BattleLog from '../components/BattleLog';

function GameScreen({ G, moves }) {
  const handleRoll = () => {
    moves.rollDice();
  };

  const handleToggleLock = (index) => {
    if (G.rollCount < 2 && G.dice.some(d => d > 0)) {
      moves.toggleDiceLock(index);
    }
  };

  const handleSelectCharacter = (charId) => {
    moves.selectCharacter(charId);
  };

  const handleComboSelect = (combo) => {
    // Select action then execute immediately
    moves.selectAction(combo.type);
    if (combo.type === 'heal') {
      moves.executeHeal();
    } else {
      moves.executeAttack();
    }
  };

  const isRollPhase = G.phase === 'roll';
  const isSelectPhase = G.phase === 'select' || G.phase === 'action';
  const isEnemyTurn = G.phase === 'enemyTurn';
  const hasCombos = G.availableCombos && G.availableCombos.length > 0;

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-gradient-gold">
            Dice & Dragons
          </h1>
          <p className="text-small text-text-secondary">Onda {G.wave}/12</p>
        </div>
        <div className="text-right">
          <p className="text-small text-text-secondary">Pontuação</p>
          <p className="text-2xl font-display font-bold text-gold">{G.score}</p>
        </div>
      </div>

      {/* Phase indicator */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background-card border border-gold-dark/30">
          {isRollPhase && <span className="text-gold">🎲 Fase: Rolar Dados</span>}
          {isSelectPhase && <span className="text-blue-accent">🎯 Escolha um personagem e combinação</span>}
          {isEnemyTurn && <span className="text-red-accent animate-pulse">👹 Turno do Inimigo...</span>}
        </div>
      </div>

      {/* Main Game Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* Left Column - Characters + Dice + Combos */}
        <div className="lg:col-span-2 space-y-6">
          {/* Characters */}
          <CharacterRoster
            characters={G.characters}
            selectedCharacter={G.selectedCharacter}
            onSelect={handleSelectCharacter}
            disabled={isRollPhase || isEnemyTurn}
          />

          {/* Dice Tray */}
          <DiceTray
            dice={G.dice}
            diceLocked={G.diceLocked}
            rolling={false}
            onRoll={handleRoll}
            onToggleLock={handleToggleLock}
            disabled={isEnemyTurn}
            rollCount={G.rollCount}
          />

          {/* Combo Panel - shown when dice are rolled and character selected */}
          {isSelectPhase && hasCombos && (
            <ComboPanel
              combos={G.availableCombos}
              selectedCharacter={G.selectedCharacter}
              selectedAction={null}
              onComboSelect={handleComboSelect}
              disabled={isEnemyTurn}
            />
          )}
        </div>

        {/* Right Column - Enemy + Log */}
        <div className="space-y-6">
          {/* Enemy */}
          <EnemyDisplay
            enemy={G.currentEnemy}
            isBoss={G.currentEnemy.tier >= 4}
          />

          {/* Battle Log */}
          <BattleLog entries={G.battleLog} />
        </div>
      </div>
    </div>
  );
}

export default GameScreen;

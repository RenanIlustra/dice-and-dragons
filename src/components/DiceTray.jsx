import React, { useState, useRef } from 'react';
import DiceArena3D from './DiceArena3D';

function DiceTray({ dice, diceLocked, rolling, onRoll, onToggleLock, disabled, rollCount }) {
  const [isRolling, setIsRolling] = useState(false);
  const rollTimeoutRef = useRef(null);

  const handleRollClick = () => {
    if (disabled || rollCount >= 2) return;
    setIsRolling(true);
    onRoll();

    // Fallback para caso algum dado não pare de rolar
    if (rollTimeoutRef.current) clearTimeout(rollTimeoutRef.current);
    rollTimeoutRef.current = setTimeout(() => {
      setIsRolling(false);
    }, 4000); // Max 4 segundos de rolagem
  };

  const handleRollComplete = () => {
    setIsRolling(false);
  };

  return (
    <div className="card-fantasy p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-display font-bold text-gradient-gold">
          🎲 Dados 3D
        </h2>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-text-secondary">Rolagens</p>
            <p className="text-2xl font-display font-bold text-gold">
              {rollCount}/2
            </p>
          </div>
          <button
            className={`btn-fantasy px-6 py-3 text-lg ${
              disabled || rollCount >= 2 || isRolling ? 'opacity-50 cursor-not-allowed' : 'animate-glow-pulse'
            }`}
            onClick={handleRollClick}
            disabled={disabled || rollCount >= 2 || isRolling}
          >
            {isRolling ? 'Rolando...' : '🎲 Rolar'}
          </button>
        </div>
      </div>

      {/* R3F Rapier Physics Arena */}
      <div className="mb-4">
        <DiceArena3D
          dice={dice}
          diceLocked={diceLocked}
          shouldRoll={isRolling}
          onRollComplete={handleRollComplete}
          onToggleLock={onToggleLock}
          disabled={disabled || rollCount >= 2 || isRolling}
        />
      </div>

      {/* Status message */}
      <div className="mt-4 text-center">
        {rollCount < 2 && dice.some(d => d > 0) && (
          <p className="text-sm text-text-secondary animate-pulse">
            ✨ Clique nos dados para travá-los antes da próxima rolagem
          </p>
        )}
        {rollCount === 0 && !dice.some(d => d > 0) && (
          <p className="text-sm text-text-secondary">
            🎯 Clique em "Rolar" para lançar os dados!
          </p>
        )}
        {rollCount === 2 && (
          <p className="text-sm text-gold">
            ⚔️ Use suas habilidades ou aguarde o turno do inimigo!
          </p>
        )}
      </div>
    </div>
  );
}

export default DiceTray;

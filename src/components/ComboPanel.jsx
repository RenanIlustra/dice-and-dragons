import React from 'react';

function ComboPanel({ combos, selectedCharacter, selectedAction, onComboSelect, disabled }) {
  if (!combos || combos.length === 0) return null;

  // Filter combos based on selected character
  const filteredCombos = selectedCharacter
    ? combos.filter(c => c.classId === selectedCharacter)
    : combos;

  if (filteredCombos.length === 0) return null;

  return (
    <div className="card-fantasy p-6">
      <h2 className="text-xl font-display font-bold text-gold mb-4">
        {selectedCharacter ? 'Habilidades Disponíveis' : 'Combinações Disponíveis'}
      </h2>

      <div className="flex flex-wrap gap-2">
        {filteredCombos.map((combo) => {
          const isSelected = selectedAction === combo.type;
          const isHeal = combo.isHeal;
          const value = isHeal ? combo.healAmount : combo.damage;

          return (
            <button
              key={`${combo.classId}-${combo.type}`}
              className={`combo-badge valid cursor-pointer text-sm px-4 py-2 ${isSelected ? 'ring-2 ring-gold' : ''}`}
              onClick={() => !disabled && onComboSelect(combo)}
              disabled={disabled}
            >
              <span>{combo.skillIcon}</span>
              <span>{combo.skillName}</span>
              <span className="text-gold-light ml-1">
                {isHeal ? `(+${value} HP)` : `(${value} dano)`}
              </span>
            </button>
          );
        })}
      </div>

      {!selectedCharacter && (
        <p className="text-center text-small text-text-secondary mt-3">
          Selecione um personagem para ver suas habilidades
        </p>
      )}
    </div>
  );
}

export default ComboPanel;

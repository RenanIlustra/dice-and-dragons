import React from 'react';
import CharacterCard from './CharacterCard';

function CharacterRoster({ characters, selectedCharacter, onSelect, disabled }) {
  const aliveCount = characters.filter(c => c.hp > 0).length;
  const isSingleCharacter = characters.length === 1;

  return (
    <div className="card-fantasy p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-display font-bold text-gold">
          {isSingleCharacter ? 'Seu Herói' : 'Personagens'}
        </h2>
        <span className="text-small text-text-secondary">
          {aliveCount}/{characters.length} vivos
        </span>
      </div>

      <div className={`grid gap-3 ${isSingleCharacter ? 'grid-cols-1 max-w-xs mx-auto' : 'grid-cols-2 lg:grid-cols-5'}`}>
        {characters.map(character => (
          <CharacterCard
            key={character.id}
            character={character}
            selected={selectedCharacter === character.id}
            disabled={disabled || isSingleCharacter} // Disable selection if only one character
            onClick={onSelect}
          />
        ))}
      </div>
    </div>
  );
}

export default CharacterRoster;

import React from 'react';

const COLOR_MAP = {
  red: 'border-red-accent/50 bg-red-accent/10',
  blue: 'border-blue-accent/50 bg-blue-accent/10',
  purple: 'border-purple-accent/50 bg-purple-accent/10',
  gold: 'border-gold/50 bg-gold/10',
  green: 'border-green-accent/50 bg-green-accent/10',
};

const COLOR_TEXT_MAP = {
  red: 'text-red-accent',
  blue: 'text-blue-accent',
  purple: 'text-purple-accent',
  gold: 'text-gold',
  green: 'text-green-accent',
};

function HealthBar({ current, max }) {
  const percentage = Math.max(0, (current / max) * 100);
  const className = percentage > 60 ? 'high' : percentage > 30 ? 'medium' : 'low';

  return (
    <div className="health-bar">
      <div
        className={`health-bar-fill ${className}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

function CharacterCard({ character, selected, disabled, onClick }) {
  const isDead = character.hp <= 0;
  const colorClass = COLOR_MAP[character.color] || COLOR_MAP.gold;
  const textClass = COLOR_TEXT_MAP[character.color] || COLOR_TEXT_MAP.gold;

  return (
    <div
      className={`character-card cursor-pointer ${selected ? 'selected' : ''} ${disabled || isDead ? 'disabled' : ''}`}
      onClick={() => !disabled && !isDead && onClick(character.id)}
    >
      {/* Background glow */}
      <div className={`absolute top-0 right-0 w-16 h-16 rounded-bl-full opacity-20 ${colorClass}`} />

      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-12 h-12 rounded-full ${colorClass} flex items-center justify-center text-2xl border`}>
          {character.icon}
        </div>
        <div className="flex-1">
          <h3 className={`font-display font-bold ${textClass}`}>{character.name}</h3>
          <p className="text-small text-text-secondary">{character.description}</p>
        </div>
      </div>

      {/* HP */}
      <div className="mb-3">
        <div className="flex justify-between text-small mb-1">
          <span className="text-text-secondary">HP</span>
          <span className={`font-semibold ${isDead ? 'text-red-accent' : textClass}`}>
            {character.hp}/{character.maxHp}
          </span>
        </div>
        <HealthBar current={character.hp} max={character.maxHp} />
      </div>

      {/* Status */}
      {isDead && (
        <div className="text-center py-2 bg-red-accent/20 rounded text-red-accent font-semibold text-small">
          💀 Derrotado
        </div>
      )}
    </div>
  );
}

export { HealthBar };
export default CharacterCard;

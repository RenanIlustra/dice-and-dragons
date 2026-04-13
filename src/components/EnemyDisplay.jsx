import React from 'react';

function HealthBar({ current, max, large }) {
  const percentage = Math.max(0, (current / max) * 100);
  const className = percentage > 60 ? 'high' : percentage > 30 ? 'medium' : 'low';

  return (
    <div className={`health-bar ${large ? 'h-3' : 'h-2'}`}>
      <div
        className={`health-bar-fill ${className}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

function EnemyDisplay({ enemy, isBoss }) {
  const healthPercentage = Math.round((enemy.hp / enemy.maxHp) * 100);

  return (
    <div className={`enemy-display ${isBoss ? 'boss' : ''}`}>
      {/* Background effect for boss */}
      {isBoss && (
        <div className="absolute inset-0 bg-gradient-to-t from-red-accent/10 to-transparent pointer-events-none" />
      )}

      <div className="relative z-10">
        {/* Enemy Icon */}
        <div className={`text-6xl sm:text-7xl mb-4 ${isBoss ? 'animate-pulse' : ''}`}>
          {enemy.icon}
        </div>

        {/* Name and Tier */}
        <h2 className={`font-display font-bold mb-2 ${isBoss ? 'text-2xl text-red-accent' : 'text-xl text-text-primary'}`}>
          {enemy.name}
        </h2>
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="combo-badge">
            Tier {enemy.tier}
          </span>
          <span className="text-small text-text-secondary">
            ATK: {enemy.attack} | DEF: {enemy.defense}
          </span>
        </div>

        {/* HP */}
        <div className="mb-2">
          <div className="flex justify-between text-small mb-1">
            <span className="text-text-secondary">HP do Inimigo</span>
            <span className="font-semibold text-red-accent">
              {enemy.hp}/{enemy.maxHp} ({healthPercentage}%)
            </span>
          </div>
          <HealthBar current={enemy.hp} max={enemy.maxHp} large />
        </div>
      </div>
    </div>
  );
}

export { HealthBar };
export default EnemyDisplay;

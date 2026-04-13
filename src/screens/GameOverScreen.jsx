import React from 'react';

function GameOverScreen({ score, wave, enemy, onPlayAgain }) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Background effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-accent/10 via-transparent to-background" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
        {/* Skull */}
        <div className="text-8xl mb-6 animate-pulse">💀</div>

        <h1 className="text-5xl sm:text-6xl font-display font-black text-red-accent mb-4">
          Derrota
        </h1>

        <p className="text-xl text-text-secondary mb-2">
          Todos os seus personagens caíram em batalha.
        </p>

        {enemy && (
          <p className="text-lg text-red-accent mb-8">
          {enemy.icon} {enemy.name} foi o último inimigo.
          </p>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8 max-w-md mx-auto">
          <div className="card-fantasy p-4">
            <p className="text-small text-text-secondary mb-1">Pontuação Final</p>
            <p className="text-3xl font-display font-bold text-gold">{score}</p>
          </div>
          <div className="card-fantasy p-4">
            <p className="text-small text-text-secondary mb-1">Ondas Completas</p>
            <p className="text-3xl font-display font-bold text-gold">{wave - 1}/12</p>
          </div>
        </div>

        {/* Play again */}
        <button
          className="btn-fantasy text-lg px-10 py-4"
          onClick={onPlayAgain}
        >
          ⚔️ Tentar Novamente
        </button>
      </div>
    </div>
  );
}

export default GameOverScreen;

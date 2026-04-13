import React from 'react';

function VictoryScreen({ score, wave, characters, onPlayAgain }) {
  const aliveCount = characters.filter(c => c.hp > 0).length;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-gold/10 via-transparent to-background" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        {/* Trophy */}
        <div className="text-8xl mb-6 animate-bounce">🏆</div>

        <h1 className="text-5xl sm:text-6xl font-display font-black text-gradient-gold mb-4">
          Vitória!
        </h1>

        <p className="text-xl text-text-secondary mb-8">
          Você derrotou todas as 12 ondas de monstros!
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="card-fantasy p-4">
            <p className="text-small text-text-secondary mb-1">Pontuação</p>
            <p className="text-3xl font-display font-bold text-gold">{score}</p>
          </div>
          <div className="card-fantasy p-4">
            <p className="text-small text-text-secondary mb-1">Ondas</p>
            <p className="text-3xl font-display font-bold text-gold">12/12</p>
          </div>
          <div className="card-fantasy p-4">
            <p className="text-small text-text-secondary mb-1">Sobreviventes</p>
            <p className="text-3xl font-display font-bold text-green-accent">{aliveCount}/{characters.length}</p>
          </div>
        </div>

        {/* Characters status */}
        <div className="card-fantasy p-6 mb-8">
          <h3 className="text-lg font-display font-bold text-gold mb-4">Seus Heróis</h3>
          <div className="flex items-center justify-center gap-4 text-4xl">
            {characters.map(char => (
              <div key={char.id} className={`text-center ${char.hp > 0 ? 'opacity-100' : 'opacity-30'}`}>
                <div>{char.icon}</div>
                <p className="text-xs text-text-secondary mt-1">{char.hp} HP</p>
              </div>
            ))}
          </div>
        </div>

        {/* Play again */}
        <button
          className="btn-fantasy text-lg px-10 py-4"
          onClick={onPlayAgain}
        >
          🎲 Jogar Novamente
        </button>
      </div>
    </div>
  );
}

export default VictoryScreen;

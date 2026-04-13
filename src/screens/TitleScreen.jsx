import React from 'react';

function TitleScreen({ onStart }) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/images/hero-bg.png)' }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/50" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Title */}
        <div className="mb-6">
          <div className="text-6xl sm:text-8xl mb-4 animate-bounce">🎲</div>
          <h1 className="text-5xl sm:text-7xl font-display font-black text-gradient-gold mb-4">
            Dice & Dragons
          </h1>
          <p className="text-xl sm:text-2xl font-display text-text-secondary">
            O Boardgame de Fantasia
          </p>
        </div>

        {/* Description */}
        <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto mb-8 leading-relaxed">
          Role 5 dados, combine faces e use as habilidades de 5 classes lendárias
          para derrotar monstros em 12 ondas de batalha épica.
        </p>

        {/* Character classes preview */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 mb-10 text-3xl sm:text-5xl">
          <span className="animate-pulse">⚔️</span>
          <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>🔮</span>
          <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>🗡️</span>
          <span className="animate-pulse" style={{ animationDelay: '0.6s' }}>✨</span>
          <span className="animate-pulse" style={{ animationDelay: '0.8s' }}>🏹</span>
        </div>

        {/* Start button */}
        <button
          className="btn-fantasy text-lg px-12 py-4 animate-glow-pulse"
          onClick={onStart}
        >
          ⚔️ Iniciar Aventura
        </button>

        {/* Instructions */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-3xl mx-auto">
          <div className="card-fantasy p-4">
            <h3 className="text-gold font-display font-bold mb-2">1. Role os Dados</h3>
            <p className="text-small text-text-secondary">Lance 5 dados e tente combinações poderosas</p>
          </div>
          <div className="card-fantasy p-4">
            <h3 className="text-gold font-display font-bold mb-2">2. Escolha o Herói</h3>
            <p className="text-small text-text-secondary">Selecione um personagem com a combinação certa</p>
          </div>
          <div className="card-fantasy p-4">
            <h3 className="text-gold font-display font-bold mb-2">3. Derrote os Monstros</h3>
            <p className="text-small text-text-secondary">Supere 12 ondas de inimigos cada vez mais fortes</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TitleScreen;

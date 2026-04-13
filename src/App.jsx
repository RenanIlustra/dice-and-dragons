import React, { useState, useEffect, useRef } from 'react';
import { Client } from 'boardgame.io/react';
import DiceGame from './game/index.js';
import TitleScreen from './screens/TitleScreen';
import ClassSelectionScreen from './screens/ClassSelectionScreen';
import GameScreen from './screens/GameScreen';
import VictoryScreen from './screens/VictoryScreen';
import GameOverScreen from './screens/GameOverScreen';

// Custom board component that receives G and moves from boardgame.io
function Board({ G, ctx, moves, events, isActive, playerID }) {
  // Check game state transitions
  if (G.gameOver && G.victory) {
    return (
      <VictoryScreen
        score={G.score}
        wave={G.wave}
        characters={G.characters}
        onPlayAgain={() => window.location.reload()}
      />
    );
  }

  if (G.gameOver && !G.victory) {
    return (
      <GameOverScreen
        score={G.score}
        wave={G.wave}
        enemy={G.currentEnemy}
        onPlayAgain={() => window.location.reload()}
      />
    );
  }

  return (
    <GameScreen
      G={G}
      ctx={ctx}
      moves={moves}
    />
  );
}

// We'll create the client dynamically based on selectedClass
let AppBoard = null;

function getAppBoard(selectedClass) {
  // Create a game config with the selected class
  const GameWithClass = {
    ...DiceGame,
    setup: (ctx, setupData) => {
      return DiceGame.setup(ctx, setupData, selectedClass);
    },
  };

  return Client({
    game: GameWithClass,
    board: Board,
    debug: false,
  });
}

function App() {
  const [screen, setScreen] = useState('title');
  const [selectedClass, setSelectedClass] = useState(null);
  const [gameKey, setGameKey] = useState(0);
  const ClientComponent = useRef(null);

  // Create the client when selectedClass changes
  useEffect(() => {
    if (selectedClass && screen === 'game') {
      ClientComponent.current = getAppBoard(selectedClass);
      setGameKey(prev => prev + 1); // Force re-render
    }
  }, [selectedClass, screen]);

  if (screen === 'title') {
    return <TitleScreen onStart={() => setScreen('classSelection')} />;
  }

  if (screen === 'classSelection') {
    return (
      <ClassSelectionScreen
        onSelectClass={(classId) => {
          setSelectedClass(classId);
          setScreen('game');
        }}
        onBack={() => setScreen('title')}
      />
    );
  }

  // Render the game client
  if (screen === 'game' && ClientComponent.current) {
    const GameClient = ClientComponent.current;
    return (
      <div className="min-h-screen bg-background" key={gameKey}>
        <GameClient />
      </div>
    );
  }

  return null;
}

export default App;

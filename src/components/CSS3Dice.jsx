/**
 * CSS3Dice - Dado 3D usando CSS puro
 * 
 * Características:
 * - Cubo 3D com CSS transforms
 * - Animação de rolagem
 * - Interação com mouse
 * - Sem dependências externas
 */

import React, { useState, useEffect, useCallback } from 'react';

// Padrões de pontos para cada face
const FACE_PATTERNS = {
  1: [[0.5, 0.5]],
  2: [[0.25, 0.25], [0.75, 0.75]],
  3: [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75]],
  4: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]],
  5: [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]],
  6: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.5], [0.75, 0.5], [0.25, 0.75], [0.75, 0.75]],
};

function CSS3Dice({ value = 1, index = 0, locked = false, rolling = false, onClick, disabled = false }) {
  const [rotation, setRotation] = useState({ x: -20, y: 30 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [animateRoll, setAnimateRoll] = useState(false);

  // Animação de rolagem
  useEffect(() => {
    if (rolling && value > 0) {
      setAnimateRoll(true);
      
      // Rotação aleatória durante a rolagem
      const rollDuration = 1000;
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / rollDuration, 1);
        
        if (progress < 1) {
          // Rotação rápida no início, diminui no final
          const speed = (1 - progress) * 720;
          setRotation({
            x: -20 + speed * Math.sin(elapsed * 0.01),
            y: 30 + speed * Math.cos(elapsed * 0.01),
          });
          requestAnimationFrame(animate);
        } else {
          // Rotação final baseada no valor
          setRotation(getRotationForValue(value));
          setAnimateRoll(false);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [rolling, value]);

  // Calcula rotação final baseada no valor
  const getRotationForValue = (val) => {
    const rotations = {
      1: { x: 0, y: 0 },
      2: { x: 0, y: 90 },
      3: { x: 0, y: -90 },
      4: { x: -90, y: 0 },
      5: { x: 90, y: 0 },
      6: { x: 180, y: 0 },
    };
    return rotations[val] || rotations[1];
  };

  // Handlers de mouse
  const handleMouseDown = useCallback((e) => {
    if (disabled || locked) return;
    setIsDragging(true);
    setDragStart({
      x: e.clientX - rotation.y,
      y: e.clientY - rotation.x,
    });
  }, [disabled, locked, rotation]);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    
    const newY = e.clientX - dragStart.x;
    const newX = -(e.clientY - dragStart.y);
    
    setRotation({ x: newX, y: newY });
  }, [isDragging, dragStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleClick = useCallback(() => {
    if (!disabled && onClick) {
      onClick(index);
    }
  }, [disabled, onClick, index]);

  // Renderiza os pontos de uma face
  const renderDots = (faceValue) => {
    const pattern = FACE_PATTERNS[faceValue] || FACE_PATTERNS[1];
    
    return (
      <div className="dice-face-dots">
        {pattern.map((pos, i) => (
          <div
            key={i}
            className="dice-dot"
            style={{
              left: `${pos[0] * 100}%`,
              top: `${pos[1] * 100}%`,
            }}
          />
        ))}
      </div>
    );
  };

  // Oposto de cada face
  const getOppositeFace = (face) => {
    return 7 - face;
  };

  return (
    <div
      className={`css3-dice-container ${locked ? 'locked' : ''} ${isDragging ? 'dragging' : ''}`}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`css3-dice ${animateRoll ? 'rolling' : ''}`}
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Face 1 - Front */}
        <div className="dice-face dice-face-front">
          {renderDots(1)}
        </div>

        {/* Face 2 - Right */}
        <div className="dice-face dice-face-right">
          {renderDots(2)}
        </div>

        {/* Face 3 - Left */}
        <div className="dice-face dice-face-left">
          {renderDots(3)}
        </div>

        {/* Face 4 - Top */}
        <div className="dice-face dice-face-top">
          {renderDots(4)}
        </div>

        {/* Face 5 - Bottom */}
        <div className="dice-face dice-face-bottom">
          {renderDots(5)}
        </div>

        {/* Face 6 - Back */}
        <div className="dice-face dice-face-back">
          {renderDots(6)}
        </div>

        {/* Glow effect */}
        <div className={`dice-glow ${isHovered ? 'visible' : ''}`} />
      </div>

      {/* Lock indicator */}
      {locked && (
        <div className="dice-lock-badge">
          🔒
        </div>
      )}

      {/* Value badge */}
      {value > 0 && !rolling && (
        <div className={`dice-value-badge ${locked ? 'locked' : ''}`}>
          {value}
        </div>
      )}
    </div>
  );
}

export default CSS3Dice;

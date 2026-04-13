import React, { useState, useEffect, useRef } from 'react';

// Dice face patterns (using dots)
const FACE_PATTERNS = {
  1: [0, 0, 0, 0, 1, 0, 0, 0, 0],
  2: [1, 0, 0, 0, 0, 0, 0, 0, 1],
  3: [1, 0, 0, 0, 1, 0, 0, 0, 1],
  4: [1, 0, 1, 0, 0, 0, 1, 0, 1],
  5: [1, 0, 1, 0, 1, 0, 1, 0, 1],
  6: [1, 0, 1, 1, 0, 1, 1, 0, 1],
};

function Dice({ value, index, locked, rolling, onClick, disabled }) {
  const diceRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isRolling, setIsRolling] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Animate rolling
  useEffect(() => {
    if (rolling) {
      setIsRolling(true);
      
      // Random rotations during roll
      const rollAnimations = [];
      for (let i = 0; i < 10; i++) {
        rollAnimations.push({
          x: Math.random() * 360,
          y: Math.random() * 360,
        });
      }
      
      rollAnimations.forEach((rot, i) => {
        setTimeout(() => {
          setRotation(rot);
        }, i * 80);
      });
      
      // Final position based on value
      const timer = setTimeout(() => {
        setRotation(getFinalRotation(value));
        setIsRolling(false);
        // Bounce effect
        setPosition(prev => ({ ...prev, y: -20 }));
        setTimeout(() => {
          setPosition({ x: 0, y: 0 });
        }, 200);
      }, 800);
      
      return () => clearTimeout(timer);
    }
  }, [rolling, value]);

  // Calculate final rotation based on dice value
  const getFinalRotation = (val) => {
    const rotations = {
      1: { x: 0, y: 0 },
      2: { x: 0, y: 90 },
      3: { x: 0, y: 180 },
      4: { x: 0, y: 270 },
      5: { x: 0, y: 0 }, // Front face
      6: { x: 0, y: 90 },
    };
    return rotations[val] || { x: 0, y: 0 };
  };

  // Mouse event handlers for dragging
  const handleMouseDown = (e) => {
    if (disabled || isRolling) return;
    e.preventDefault();
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
    
    // Add wiggle animation
    if (diceRef.current) {
      diceRef.current.style.animation = 'dice-wiggle 0.3s ease-in-out';
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;
    
    setPosition({ x: newX, y: newY });
    
    // Add rotation based on movement
    const deltaX = e.movementX || 0;
    const deltaY = e.movementY || 0;
    setRotation(prev => ({
      x: prev.x + deltaY * 2,
      y: prev.y + deltaX * 2,
    }));
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    
    // Snap back to original position with animation
    setPosition({ x: 0, y: 0 });
    
    if (diceRef.current) {
      diceRef.current.style.animation = 'dice-snap 0.3s ease-out';
    }
  };

  // Touch event handlers for mobile
  const handleTouchStart = (e) => {
    if (disabled || isRolling) return;
    e.preventDefault();
    const touch = e.touches[0];
    setIsDragging(true);
    setDragOffset({
      x: touch.clientX - position.x,
      y: touch.clientY - position.y,
    });
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const touch = e.touches[0];
    
    const newX = touch.clientX - dragOffset.x;
    const newY = touch.clientY - dragOffset.y;
    
    setPosition({ x: newX, y: newY });
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    setPosition({ x: 0, y: 0 });
  };

  // Handle click to lock/unlock
  const handleClick = () => {
    if (!disabled && onClick && !isDragging) {
      onClick(index);
    }
  };

  const handleDoubleClick = () => {
    if (!disabled && onClick) {
      // Double click locks immediately
      onClick(index);
    }
  };

  const isAvailable = !disabled && !isRolling && value > 0 && !locked;

  // Render dice dots
  const renderDots = (faceValue) => {
    const pattern = FACE_PATTERNS[faceValue] || FACE_PATTERNS[1];
    return (
      <div className="dice-dots">
        {pattern.map((dot, i) => (
          <div 
            key={i} 
            className={`dice-dot ${dot ? 'active' : ''}`}
          />
        ))}
      </div>
    );
  };

  // Get the number to show on top face
  const getTopFaceNumber = () => {
    return value || '?';
  };

  return (
    <div 
      className={`dice-3d-wrapper ${isDragging ? 'dragging' : ''} ${locked ? 'locked' : ''}`}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
    >
      <div 
        ref={diceRef}
        className={`dice-3d ${isRolling ? 'rolling' : ''} ${locked ? 'locked' : ''} ${isAvailable ? 'available' : ''}`}
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          handleMouseUp();
          setShowTooltip(false);
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        onMouseEnter={() => setShowTooltip(true)}
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* Front face (value) */}
        <div className="dice-face front">
          {value > 0 ? renderDots(value) : '?'}
        </div>
        
        {/* Back face (1) */}
        <div className="dice-face back">1</div>
        
        {/* Right face (2) */}
        <div className="dice-face right">2</div>
        
        {/* Left face (3) */}
        <div className="dice-face left">3</div>
        
        {/* Top face (4) */}
        <div className="dice-face top">4</div>
        
        {/* Bottom face (5) */}
        <div className="dice-face bottom">5</div>
      </div>

      {/* Lock indicator */}
      {locked && (
        <div className="dice-lock-indicator">
          🔒
        </div>
      )}

      {/* Tooltip */}
      {showTooltip && !isRolling && value > 0 && (
        <div className="dice-tooltip">
          {locked ? 'Clique duplo para destravar' : 'Clique para travar'}
        </div>
      )}

      {/* Value badge */}
      {value > 0 && (
        <div className={`dice-value-badge ${locked ? 'locked' : ''}`}>
          {value}
        </div>
      )}
    </div>
  );
}

export default Dice;

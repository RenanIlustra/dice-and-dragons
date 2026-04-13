import React, { useState } from 'react';
import { getAllClasses, getSkillById } from '../game/skill-tomes.js';

function ClassSelectionScreen({ onSelectClass, onBack }) {
  const [selectedClass, setSelectedClass] = useState(null);
  const [expandedCard, setExpandedCard] = useState(null);

  const classes = getAllClasses();

  const handleCardClick = (classId) => {
    if (expandedCard === classId) {
      setExpandedCard(null);
    } else {
      setExpandedCard(classId);
      setSelectedClass(classId);
    }
  };

  const handleConfirm = () => {
    if (selectedClass) {
      onSelectClass(selectedClass);
    }
  };

  const handleCancel = () => {
    setSelectedClass(null);
    setExpandedCard(null);
  };

  // Color mapping for classes
  const colorMap = {
    red: 'from-red-500/20 to-red-600/10 border-red-500/50',
    blue: 'from-blue-500/20 to-blue-600/10 border-blue-500/50',
    purple: 'from-purple-500/20 to-purple-600/10 border-purple-500/50',
    gold: 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/50',
    green: 'from-green-500/20 to-green-600/10 border-green-500/50',
  };

  const textColorMap = {
    red: 'text-red-400',
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    gold: 'text-yellow-400',
    green: 'text-green-400',
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden p-4">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/images/hero-bg.png)' }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/50" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-gradient-gold mb-3">
            Escolha sua Classe
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Selecione um herói para iniciar sua aventura. Cada classe possui habilidades únicas baseadas em combinações de dados.
          </p>
        </div>

        {/* Class Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {classes.map((classData) => {
            const isExpanded = expandedCard === classData.id;
            const isSelected = selectedClass === classData.id;
            const gradientClass = colorMap[classData.color] || colorMap.red;
            const textClass = textColorMap[classData.color] || textColorMap.red;

            return (
              <div
                key={classData.id}
                onClick={() => handleCardClick(classData.id)}
                className={`
                  cursor-pointer transition-all duration-300 ease-in-out
                  ${isExpanded ? 'sm:col-span-2 lg:col-span-3' : ''}
                  ${isSelected ? 'ring-2 ring-gold ring-offset-2 ring-offset-background' : ''}
                `}
              >
                {/* Card Container */}
                <div
                  className={`
                    card-fantasy bg-gradient-to-br ${gradientClass}
                    border-2 ${isSelected ? 'border-gold' : 'border-gold-dark/30'}
                    hover:border-gold-dark/60 transition-all duration-300
                    ${isExpanded ? 'p-6' : 'p-4'}
                  `}
                >
                  {/* Card Header */}
                  <div className="flex items-center gap-4 mb-3">
                    {/* Icon */}
                    <div className="text-4xl sm:text-5xl">{classData.icon}</div>

                    {/* Info */}
                    <div className="flex-1">
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-text-primary mb-1">
                        {classData.name}
                      </h3>
                      <p className="text-sm text-text-secondary">{classData.description}</p>
                    </div>

                    {/* HP Badge */}
                    <div className="text-right">
                      <div className="text-xs text-text-secondary mb-1">HP</div>
                      <div className={`text-2xl font-display font-bold ${textClass}`}>
                        {classData.maxHp}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Content - Skills */}
                  {isExpanded && (
                    <div className="mt-6 pt-6 border-t border-gold-dark/30 animate-fade-in">
                      <h4 className="text-lg font-display font-bold text-gold mb-4">
                        Habilidades
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {classData.skillIds.map((skillId) => {
                          const skill = getSkillById(classData.id, skillId);
                          if (!skill) return null;

                          const isHeal = skill.healFormula !== undefined;
                          const isDamage = skill.damageFormula !== undefined;

                          return (
                            <div
                              key={skillId}
                              className="bg-background/50 rounded-lg p-4 border border-gold-dark/20"
                            >
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl">{skill.icon}</span>
                                <h5 className="text-base font-display font-bold text-text-primary">
                                  {skill.name}
                                </h5>
                              </div>
                              <p className="text-sm text-text-secondary mb-3">
                                {skill.description}
                              </p>
                              <div className="flex items-center gap-3 text-xs">
                                {isDamage && (
                                  <span className="px-2 py-1 rounded bg-red-500/20 text-red-400 border border-red-500/30">
                                    ⚔️ Dano
                                  </span>
                                )}
                                {isHeal && (
                                  <span className="px-2 py-1 rounded bg-green-500/20 text-green-400 border border-green-500/30">
                                    💚 Cura
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Class Strategy Tip */}
                      <div className="mt-4 p-3 bg-background-card/50 rounded-lg border border-gold-dark/20">
                        <p className="text-xs text-text-secondary">
                          <span className="text-gold font-bold">💡 Dica:</span>
                          {classData.id === 'warrior' && ' Procure dados repetidos para maximizar seu dano!'}
                          {classData.id === 'mage' && ' Tente formar sequências numéricas consecutivas!'}
                          {classData.id === 'rogue' && ' Mantenha todos os dados diferentes para ataques furtivos!'}
                          {classData.id === 'cleric' && ' Triplas permitem curar aliados ou causar dano sagrado!'}
                          {classData.id === 'ranger' && ' Combine pares com números ímpares para ataques precisos!'}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Collapse indicator */}
                  {!isExpanded && (
                    <div className="mt-2 text-center">
                      <span className="text-xs text-text-secondary">
                        Clique para ver habilidades ▼
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={onBack}
            className="btn-fantasy-secondary px-8 py-3"
          >
            ← Voltar
          </button>

          <button
            onClick={handleConfirm}
            disabled={!selectedClass}
            className={`
              btn-fantasy px-8 py-3
              ${!selectedClass ? 'opacity-50 cursor-not-allowed' : 'animate-glow-pulse'}
            `}
          >
            {selectedClass ? '⚔️ Confirmar Escolha' : 'Selecione uma Classe'}
          </button>

          {selectedClass && (
            <button
              onClick={handleCancel}
              className="btn-fantasy-secondary px-8 py-3 text-red-400 border-red-500/30 hover:border-red-500/60"
            >
              ✕ Cancelar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ClassSelectionScreen;

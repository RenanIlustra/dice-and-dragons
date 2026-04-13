# Dice & Dragons - Planejamento

## Visão Geral

**Dice & Dragons** é um boardgame web onde o jogador lança 5 dados e usa combinações de faces para ativar habilidades de personagens baseados nas classes clássicas de D&D, atacando ou defendendo contra desafios progressivos.

O jogo foi desenvolvido como um projeto demo para demonstrar a arquitetura modular de Tomos de Habilidades e Bestiário, permitindo fácil expansão de conteúdo.

---

## Stack Tecnológica

### Frontend

| Camada | Tecnologia | Versão | Status |
|--------|-----------|--------|--------|
| **Game Engine** | **Boardgame.io** | ^0.50.2 | ✅ Implementado |
| **UI Library** | **React** | ^19.2.5 | ✅ Implementado |
| **DOM Renderer** | **React DOM** | ^19.2.5 | ✅ Implementado |
| **Icons** | **Lucide React** | ^1.8.0 | ✅ Implementado |
| **Build Tool** | **Vite** | ^8.0.8 | ✅ Configurado |
| **Estilização** | **Tailwind CSS** | ^3.4.19 | ✅ Configurado |
| **PostCSS** | **Autoprefixer** | ^10.4.27 | ✅ Configurado |
| **Fontes** | **Cinzel + Inter** (Google Fonts) | - | ✅ Configurado |

### Backend (para expansão futura)

| Tecnologia | Uso | Status |
|-----------|-----|--------|
| Boardgame.io Server | Multiplayer online | ⬜ Pendente |
| Supabase | High scores, progresso | ⬜ Pendente |

---

## Arquitetura: Sistema de Tomos de Habilidades

O jogo utiliza um sistema modular onde **cada classe possui seu próprio Tomo de Habilidades** independente, facilitando a adição de novas classes e habilidades.

### Estrutura de Arquivos Atual

```
board-demo/
├── src/
│   ├── game/                          # Lógica do jogo (Boardgame.io)
│   │   ├── index.js                   # Game definition
│   │   ├── moves.js                   # Movimentos do jogo
│   │   ├── constants.js               # Wrappers de compatibilidade
│   │   ├── skill-tomes.js             # Orquestrador dos Tomos de Classes
│   │   │
│   │   ├── classes/                   # 📚 TOMOS DE HABILIDADES
│   │   │   ├── utils.js               # Utilitários compartilhados
│   │   │   ├── warrior.js             # ⚔️ Tomo do Guerreiro
│   │   │   ├── mage.js                # 🔮 Tomo do Mago
│   │   │   ├── rogue.js               # 🗡️ Tomo do Ladino
│   │   │   ├── cleric.js              # ✨ Tomo do Clérigo
│   │   │   └── ranger.js              # 🏹 Tomo do Ranger
│   │   │
│   │   └── enemies/                   # 📖 BESTIÁRIO DE INIMIGOS
│   │       ├── index.js               # API pública do Bestiário
│   │       ├── enemy-tomes.js         # Orquestrador dos Tomos de Inimigos
│   │       ├── goblin.js              # 👺 Tier 1
│   │       ├── kobold.js              # 🦎 Tier 1
│   │       ├── slime.js               # 🟢 Tier 1
│   │       ├── orc.js                 # 👹 Tier 2
│   │       ├── skeleton.js            # 💀 Tier 2
│   │       ├── spider.js              # 🕷️ Tier 2
│   │       ├── troll.js               # 🧌 Tier 3
│   │       ├── ogre.js                # 👤 Tier 3
│   │       ├── warlock.js             # 🧙 Tier 3
│   │       ├── dragon.js              # 🐉 Tier 4 (Boss)
│   │       ├── demon.js               # 😈 Tier 5 (Boss)
│   │       └── lich.js                # 🦴 Tier 5 (Boss)
│   │
│   ├── components/                    # Componentes React
│   │   ├── PhysicsDice3D.jsx          # Cubo 3D individual com física
│   │   ├── DiceArena3D.jsx            # Arena 3D completa com luz e cenário
│   │   ├── DiceTray.jsx               # Bandeja dos dados + painel UI
│   │   ├── CharacterCard.jsx          # Card do personagem
│   │   ├── CharacterRoster.jsx        # Lista de personagens
│   │   ├── EnemyDisplay.jsx           # Display do inimigo
│   │   ├── ComboPanel.jsx             # Painel de habilidades
│   │   └── BattleLog.jsx              # Log de combate
│   │
│   ├── screens/                       # Telas do jogo
│   │   ├── TitleScreen.jsx            # Tela inicial
│   │   ├── GameScreen.jsx             # Tela principal
│   │   ├── VictoryScreen.jsx          # Tela de vitória
│   │   └── GameOverScreen.jsx         # Tela de game over
│   │
│   ├── index.css                      # Design system (tokens, animações)
│   ├── main.jsx                       # Entry point
│   └── App.jsx                        # Root + Boardgame.io client
│
├── public/
│   ├── images/
│   │   └── hero-bg.png                # Imagem hero gerada
│   └── dice-icon.svg                  # Ícone do app
│
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.cjs
```

### Como Funciona o Sistema de Tomos

Cada Tomo é um módulo independente que define:
1. **Informações base** da classe (HP, ícone, cor, descrição)
2. **Habilidades** com condições de ativação e fórmulas de dano/cura
3. **Detector de combos** que verifica quais habilidades estão ativas

```
src/game/classes/warrior.js
├── warriorSkills = {
│     ├── pairAttack: { condition, damageFormula }
│     └── quadAttack: { condition, damageFormula }
│   }
├── getClass() → { id, name, icon, maxHp, color, skillIds }
├── getSkill(id) → habilidade específica
└── detectCombos(dice) → combos ativos para os dados atuais
```

### Como Adicionar Nova Classe

1. Criar arquivo `src/game/classes/novaClasse.js`:
```javascript
const novaClasseSkills = {
  minhaHabilidade: {
    id: 'minhaHabilidade',
    name: 'Nome da Habilidade',
    icon: '💥',
    condition: (dice) => { /* retorna true se ativada */ },
    damageFormula: (dice) => { /* retorna dano */ },
  },
};

export default {
  getClass() {
    return {
      id: 'novaClasse',
      name: 'Nome da Classe',
      icon: '🎭',
      maxHp: 50,
      class: 'novaClasse',
      color: 'gold',
      description: 'Descrição da classe',
      skillIds: ['minhaHabilidade'],
    };
  },
  getSkill(skillId) { return novaClasseSkills[skillId]; },
  detectCombos(dice) { /* retorna combos ativos */ },
};
```

2. Registrar em `skill-tomes.js`:
```javascript
import novaClasseTome from './classes/novaClasse.js';

export const CLASS_TOMES = {
  warrior, mage, rogue, cleric, ranger,
  novaClasse: novaClasseTome,  // ← Aqui
};
```

### Como Adicionar Habilidade a Classe Existente

Edite **apenas** o arquivo do Tomo da classe:

```javascript
// src/game/classes/warrior.js
const warriorSkills = {
  pairAttack: { /* ... existente ... */ },
  quadAttack: { /* ... existente ... */ },
  
  // ← Adicionar nova habilidade aqui
  furyStrike: {
    id: 'furyStrike',
    name: 'Golpe de Fúria',
    icon: '🔥',
    condition: (dice) => dice.filter(d => d >= 5).length >= 2,
    damageFormula: (dice) => dice.filter(d => d >= 5).length * 15,
  },
};
```

---

## Arquitetura: Sistema de Bestiário de Inimigos

O jogo utiliza um sistema modular onde **cada inimigo possui seu próprio Tomo** independente, facilitando a adição de novos inimigos e habilidades especiais.

### Como Funciona o Bestiário

Cada Tomo de Inimigo é um módulo independente que define:
1. **Informações base** (HP, ATK, DEF, tier, descrição)
2. **Habilidades especiais** com condições de ativação e execução
3. **Comportamento de IA** que decide qual habilidade usar

```
src/game/enemies/dragon.js
├── dragonSkills = {
│     ├── basicAttack: { condition, execute }
│     ├── fireBreath: { condition, execute, cooldown }
│     └── flight: { condition, execute }
│   }
├── getBase() → { id, name, icon, maxHp, attack, defense, tier, skillIds }
├── getSkill(id) → habilidade específica
├── executeTurn(characters, gameState) → executa turno do inimigo
└── checkSpecialAbility(dice, characters) → verifica habilidade especial
```

### Tipos de Habilidades de Inimigos

Cada inimigo pode ter habilidades especiais que executam diferentes tipos de ação:

| Tipo | Descrição | Exemplo |
|------|-----------|---------|
| **single** | Ataque em alvo único | Goblin Ataque Rápido |
| **aoe** | Dano em área (todos os personagens) | Dragão Sopro de Fogo |
| **heal** | Regeneração de HP do inimigo | Troll Regeneração |
| **debuff** | Reduz stats do personagem | Bruxo Maldição |
| **buff** | Aumenta stats do inimigo | Demônio Drenar Vida |

### Como Adicionar Novo Inimigo

1. Criar arquivo `src/game/enemies/novoInimigo.js`:
```javascript
const novoInimigoSkills = {
  basicAttack: {
    id: 'basicAttack',
    name: 'Ataque Básico',
    icon: '⚔️',
    condition: () => true,
    execute: (enemy, characters) => {
      const target = characters.filter(c => c.hp > 0)[0];
      if (!target) return null;
      return { target: target.id, damage: enemy.attack, skill: 'basicAttack' };
    },
  },
  
  specialAbility: {
    id: 'specialAbility',
    name: 'Habilidade Especial',
    icon: '💥',
    condition: (characters) => characters.some(c => c.hp < c.maxHp * 0.5),
    execute: (enemy, characters) => {
      // Lógica da habilidade especial
      return { target: targetId, damage: enemy.attack * 2, skill: 'specialAbility' };
    },
  },
};

export default {
  getBase() {
    return {
      id: 'novoInimigo',
      name: 'Nome do Inimigo',
      icon: '🎭',
      maxHp: 50,
      attack: 10,
      defense: 5,
      tier: 2,
      description: 'Descrição do inimigo',
      skillIds: ['basicAttack', 'specialAbility'],
    };
  },
  
  getSkill(skillId) { return novoInimigoSkills[skillId]; },
  
  executeTurn(characters, gameState) {
    // Tenta habilidade especial primeiro
    if (novoInimigoSkills.specialAbility.condition(characters) && Math.random() < 0.5) {
      const result = novoInimigoSkills.specialAbility.execute({ attack: 10 }, characters);
      if (result) return result;
    }
    // Fallback: ataque básico
    return novoInimigoSkills.basicAttack.execute({ attack: 10 }, characters);
  },
  
  checkSpecialAbility(dice, characters) {
    if (novoInimigoSkills.specialAbility.condition(characters)) {
      return {
        name: novoInimigoSkills.specialAbility.name,
        icon: novoInimigoSkills.specialAbility.icon,
        description: 'Descrição da habilidade especial!',
      };
    }
    return null;
  },
};
```

2. Registrar em `enemy-tomes.js`:
```javascript
import novoInimigoTome from './novoInimigo.js';

export const ENEMY_TOMES = {
  goblin, kobold, slime,
  orc, skeleton, spider,
  troll, ogre, warlock,
  dragon, demon, lich,
  novoInimigo: novoInimigoTome,  // ← Aqui
};
```

### Inimigos Implementados

| Inimigo | HP | ATK | DEF | Tier | Habilidades Especiais |
|---------|-----|-----|-----|------|----------------------|
| 👺 Goblin | 15 | 5 | 2 | 1 | Ataque Furtivo (40% quando HP baixo) |
| 🦎 Kobold | 12 | 4 | 1 | 1 | Armadilha (dano extra em HP cheio) |
| 🟢 Slime | 10 | 3 | 0 | 1 | Ataque Corrosivo + Regeneração |
| 👹 Orc | 30 | 8 | 4 | 2 | Fúria (2x dano quando HP < 40%) |
| 💀 Esqueleto | 25 | 7 | 5 | 2 | Postura Defensiva (+3 DEF) |
| 🕷️ Aranha | 22 | 9 | 3 | 2 | Veneno + Teia (reduz ATK) |
| 🧌 Troll | 50 | 12 | 6 | 3 | Regeneração (30% HP/turno) |
| 👤 Ogro | 45 | 14 | 5 | 3 | Pisoteio (dano AOE) |
| 🧙 Bruxo | 40 | 15 | 4 | 3 | Maldição (-2 ATK personagem) |
| 🐉 Dragão | 80 | 18 | 8 | 4 | Sopro de Fogo (AOE, cooldown 3) + Voo |
| 😈 Demônio | 100 | 20 | 10 | 5 | Drenar Vida + Invocar Demônio |
| 🦴 Lich | 120 | 22 | 12 | 5 | Tempestade Arcana (AOE, cooldown 4) + Trapacear Morte |

---

## Game Design

### Mecânica Principal

```
┌─────────────────────────────────────────────────┐
│              FLUXO DO TURNO                      │
│                                                  │
│  1. Rolar 5 Dados  →  2. Ver Habilidades  →  3. Escolher │
│         ↓                      ↓                ↓        │
│  Faces aleatórias    Skills disponíveis por    Personagem│
│  (1-6 cada)          Tomo de cada classe      + Habilidade│
└─────────────────────────────────────────────────┘
```

### Fluxo Principal do Jogo

```
┌─────────────────────────────────────────────────┐
│           1. TELA INICIAL                        │
│              Título + Start                       │
└─────────────────────────┬───────────────────────┘
                          ↓
┌─────────────────────────────────────────────────┐
│       2. SELEÇÃO DE CLASSE                       │
│                                                  │
│  • 5 cards de classes (expandíveis)             │
│  • Mostra habilidades, HP, dicas                │
│  • Confirmação ou volta ao menu                  │
└─────────────────────────┬───────────────────────┘
                          ↓
┌─────────────────────────────────────────────────┐
│           3. GAMEPLAY                            │
│                                                  │
│  • Seu herói + 5 dados + inimigo                │
│  • Rola dados → Ativa skills → Ataque           │
│  • Derrota 12 ondas para vencer                 │
└─────────────────────────────────────────────────┘
```

### Os 5 Dados

Cada dado gera um valor de **1 a 6**. Após rolar, o sistema consulta os Tomos para detectar habilidades ativas.

### Personagens Implementados

| # | Classe | HP | Habilidades do Tomo | Condição |
|---|--------|-----|-------------------|----------|
| 1 | **Guerreiro** ⚔️ | 50 | Ataque de Par | 2+ dados iguais |
|   | | | Ataque Quádruplo | 4 dados iguais |
| 2 | **Mago** 🔮 | 35 | Feitiço Arcano | 3+ consecutivos |
|   | | | Feitiço Supremo | 5 consecutivos |
| 3 | **Ladino** 🗡️ | 40 | Ataque Furtivo | Todos únicos |
|   | | | Golpe nas Sombras | 4+ únicos |
| 4 | **Clérigo** ✨ | 45 | Cura Divina | 3 iguais (cura) |
|   | | | Golpe Sagrado | 3 iguais (dano) |
| 5 | **Ranger** 🏹 | 42 | Tiro Certeiro | Par + ímpar |
|   | | | Chuva de Flechas | 2+ pares |

### Fórmulas de Dano por Habilidade

#### ⚔️ Guerreiro
- **Ataque de Par**: `valor × quantidade × 2`
  - Ex: `4, 4, 1, 3, 5` → Par de 4s → 4 × 2 × 2 = **16**
- **Ataque Quádruplo**: `valor × 8`
  - Ex: `5, 5, 5, 5, 2` → 5 × 8 = **40**

#### 🔮 Mago
- **Feitiço Arcano**: `soma_da_sequência × 3`
  - Ex: `2, 3, 4, 1, 6` → Seq 2-3-4 → (2+3+4) × 3 = **27**
- **Feitiço Supremo**: `soma_da_sequência × 5`
  - Ex: `1, 2, 3, 4, 5` → (1+2+3+4+5) × 5 = **75**

#### 🗡️ Ladino
- **Ataque Furtivo**: `soma_todos × 2.5`
  - Ex: `1, 3, 4, 5, 6` → 19 × 2.5 = **48**
- **Golpe nas Sombras**: `soma_únicos × 1.5`
  - Ex: `1, 2, 3, 4, 4` → (1+2+3+4) × 1.5 = **15**

#### ✨ Clérigo
- **Cura Divina**: `valor_da_tripla × 3` (cura)
  - Ex: `5, 5, 5, 2, 6` → 5 × 3 = **15 HP**
- **Golpe Sagrado**: `valor_da_tripla × 4` (dano)
  - Ex: `5, 5, 5, 2, 6` → 5 × 4 = **20**

#### 🏹 Ranger
- **Tiro Certeiro**: `soma_pares + (maior_ímpar × 2)`
  - Ex: `2, 2, 4, 4, 5` → (2+2+4+4) + (5×2) = **22**
- **Chuva de Flechas**: `soma_todos_pares × 2`
  - Ex: `3, 3, 5, 5, 2` → (3+3+5+5) × 2 = **32**

### Sistema de Inimigos

```
Onda 1-3:   Tier 1 (Fácil)     → Goblin, Kobold, Slime
Onda 4-6:   Tier 2 (Médio)     → Orc, Esqueleto, Aranha
Onda 7-9:   Tier 3 (Difícil)   → Troll, Ogro, Bruxo
Onda 10-12: Tier 4-5 (Boss)    → Dragão, Demônio, Lich
```

| Inimigo | HP | ATK | DEF | Tier |
|---------|-----|-----|-----|------|
| 👺 Goblin | 15 | 5 | 2 | 1 |
| 🦎 Kobold | 12 | 4 | 1 | 1 |
| 🟢 Slime | 10 | 3 | 0 | 1 |
| 👹 Orc | 30 | 8 | 4 | 2 |
| 💀 Esqueleto | 25 | 7 | 5 | 2 |
| 🕷️ Aranha | 22 | 9 | 3 | 2 |
| 🧌 Troll | 50 | 12 | 6 | 3 |
| 👤 Ogro | 45 | 14 | 5 | 3 |
| 🧙 Bruxo | 40 | 15 | 4 | 3 |
| 🐉 Dragão | 80 | 18 | 8 | 4 |
| 😈 Demônio | 100 | 20 | 10 | 5 |
| 🦴 Lich | 120 | 22 | 12 | 5 |

### Fluxo de Combate

```
Inimigo aparece
     ↓
Jogador rola 5 dados
     ↓
Tomas detectam habilidades ativas
     ↓
Jogador escolhe personagem → Painel mostra skills disponíveis
     ↓
Clica na habilidade → Executa (ataque ou cura)
     ↓
Calcula dano: max(1, rawDamage - defesa_inimigo)
     ↓
Inimigo derrotado? → Próxima onda
Inimigo vivo? → Inimigo ataca personagem mais fraco
     ↓
Próximo turno
```

---

## Sistema de Seleção de Classe

### Fluxo do Jogo

```
┌─────────────────────────────────────────┐
│           TELA INICIAL                    │
│     Título + "Iniciar Aventura"           │
└──────────────────┬──────────────────────┘
                   ↓
┌─────────────────────────────────────────┐
│       SELEÇÃO DE CLASSE                  │
│                                          │
│  ┌──────┐ ┌──────┐ ┌──────┐            │
│  │⚔️    │ │🔮    │ │🗡️    │            │
│  │Guerre│ │Mago  │ │Ladino│  ...        │
│  └──────┘ └──────┘ └──────┘            │
│                                          │
│  Clique para expandir e ver habilidades  │
│  Botão: "Confirmar Escolha"              │
└──────────────────┬──────────────────────┘
                   ↓
┌─────────────────────────────────────────┐
│       GAMEPLAY                           │
│                                          │
│  Seu Herói (classe selecionada)         │
│  5 Dados + Painel de Habilidades        │
│  Inimigo + Battle Log                   │
└─────────────────────────────────────────┘
```

### Características da Seleção de Classe

| Feature | Descrição |
|---------|-----------|
| **Cards Expandíveis** | Clique em um card para ver todas as habilidades |
| **Skills Detalhadas** | Ícone, nome, descrição, tipo (dano/cura) |
| **Dicas Estratégicas** | Uma dica única para cada classe |
| **Auto-Seleção** | Personagem já vem selecionado no jogo |
| **UI Adaptativa** | Layout especial quando há apenas 1 personagem |

### Como Funciona a Seleção

1. **Na tela inicial**: Clique em "⚔️ Iniciar Aventura"
2. **Na seleção de classe**: 
   - Veja todos os 5 heróis disponíveis
   - Clique em qualquer card para expandi-lo
   - Visualize as habilidades disponíveis
   - Leia a dica estratégica
3. **Confirmação**: 
   - Clique no botão "⚔️ Confirmar Escolha"
   - Ou clique em "← Voltar" para retornar ao menu
4. **No jogo**: 
   - Apenas o herói selecionado aparece
   - O herói já está automaticamente selecionado
   - Pronto para rolar os dados!

---

## Sistema de Dados 3D com Física Real

### Visão Geral

Os dados do jogo agora são **cubos 3D com física realista** usando:
- 🎲 **React Three Fiber** - Renderização 3D
- ⚡ **@react-three/rapier** - Motor de física
- 🌐 **Three.js** - Biblioteca 3D base

**Características:**
- 🎯 **Gravidade real** - Dados caem e colidem naturalmente
- 💥 **Colisões realistas** - Dados batem entre si e nas paredes
- 🔄 **Rotação física** - Torque e impulso aplicados
- 🧊 **Cubos 3D reais** - Com 6 faces texturizadas
- ✨ **Iluminação dinâmica** - Luzes e sombras 3D

### Arquitetura Técnica

```
src/components/
├── PhysicsDice3D.jsx  # Cubo 3D com física (Rapier)
├── DiceArena3D.jsx    # Arena completa com física
└── DiceTray.jsx       # Container UI
```

### Componente PhysicsDice3D.jsx

**Responsabilidades:**
- Renderizar cubo 3D com 6 faces texturizadas
- Gerenciar física com Rapier (rigidbody)
- Aplicar força de rolagem
- Detectar quando dado parou

**Props:**
```javascript
{
  value: 1-6,              // Valor do dado
  index: 0-4,              // Posição na bandeja
  locked: boolean,          // Travado?
  shouldRoll: boolean,      // Deve rolar?
  onRollComplete: function, // Callback quando parar
  onClick: function,       // Callback de travamento
  disabled: boolean         // Desabilitado?
}
```

**Estados Internos:**
- `position`: Posição 3D
- `rotation`: Rotação 3D
- `hasRolled`: boolean - Já rolou?
- `isHovered`: boolean - Mouse sobre?

### Física com Rapier

**Configuração:**
```javascript
<RigidBody
  restitution={0.6}      // Rebote
  friction={0.5}         // Atrito
  linearDamping={0.5}    // Resistência movimento
  angularDamping={0.5}   // Resistência rotação
  colliders="cuboid"     // Colisor em cubo
>
```

**Forças Aplicadas na Rolagem:**
```javascript
// Torque (rotação)
applyTorqueImpulse({
  x: (Math.random() - 0.5) * 20,
  y: (Math.random() - 0.5) * 20,
  z: (Math.random() - 0.5) * 20
});

// Impulso linear (movimento)
applyImpulse({
  x: (Math.random() - 0.5) * 10,
  y: (Math.random() - 0.5) * 5,
  z: -5 - Math.random() * 5
});
```

### Padrões Visuais (Faces do Dado)

Cada face do dado mostra pontos (dots) em padrão real:

| Valor | Padrão | Representação |
|-------|---------|---------------|
| 1 | ● | Centro |
| 2 | ●○ | Diagonal |
| 3 | ●○● | Triângulo |
| 4 | ●○ ●○ | Quadrado |
| 5 | ●○ ●○ ● | Cruz |
| 6 | ●○ ●○ ●○ | Coluna |

### Arena de Dados (DiceArena3D)

**Elementos:**
- **Chão**: Plano com física estática
- **Paredes**: 3 paredes para conter dados
- **Iluminação**: Directional + Ambient + Point
- **Sombras**: ContactShadows
- **Ambiente**: Environment preset "night"

**Configuração de Física:**
```javascript
<Physics gravity={[0, -15, 0]}>
  {/* Arena */}
  <ArenaFloor />
  <ArenaWalls />
  
  {/* Dados */}
  {dice.map((value, index) => (
    <PhysicsDice3D key={index} ... />
  ))}
</Physics>
```

### Iluminação 3D

```javascript
<ambientLight intensity={0.3} color="#d4af37" />
<directionalLight position={[5, 10, 5]} intensity={1.5} />
<pointLight position={[-5, 5, -5]} intensity={0.5} color="#4a90d9" />
<pointLight position={[0, -1, 0]} intensity={0.2} color="#d4af37" />
```

### Animações

| Animação | Trigger | Duração | Efeito |
|----------|---------|---------|--------|
| **Roll** | Física | ~2s | Rotação + colisão natural |
| **Settle** | Física | ~1s | Dado para de mover |
| **Lock** | Clique | Instant | Corpo fica estático |
| **Hover** | Mouse | 0.2s | Escala 1.05x |

### Câmera e Controles

**Câmera:**
- Posição: [0, 6, 8]
- FOV: 50°
- Near: 0.1
- Far: 100

**OrbitControls:**
- Zoom: Scroll (5-15 units)
- Rotação: Arrastar
- Pan: Desabilitado
- Limite vertical: 30° - 82°

### Estado do Dado

```javascript
{
  dice: [3, 3, 1, 5, 2],                    // Valores (1-6)
  diceLocked: [false, false, true, false, false], // Lock state
  rolling: true,                             // Animação física ativa
  rollCount: 1,                              // Contador de rolagens
  shouldRoll: false                           // Flag para física
}
```

### Tooltips e UI

**Tooltip:**
- Exibido ao passar mouse sobre dado
- Posição: Acima do dado
- Cor: Dourado

**Overlay:**
- Instruções de câmera (canto superior)
- Status de rolagem (centro inferior)

### Dicas de Uso

1. **Rotacionar câmera**: Arraste na arena 3D
2. **Zoom**: Scroll do mouse
3. **Travar dado**: Clique no dado
4. **Destravar dado**: Clique novamente
5. **Rolar**: Botão "🎲 Rolar"

### Melhorias Futuras

- [x] Física de colisão entre dados ✅
- [x] Detecção de face correta (resultado real alinhado com a engine) ✅
- [ ] Som de rolagem 3D
- [ ] Gesture para rolar (swipe/arremesso)
- [ ] Modo VR/Immersivo
- [ ] Histórico de rolagens

---

## Estado do Jogo (Boardgame.io)

```javascript
{
  dice: [3, 3, 1, 5, 2],                  // Valores dos 5 dados
  diceLocked: [false, false, true, false, false], // Dados travados
  rollCount: 1,                            // Rolagens usadas (max 2)
  
  characters: [                            // Estado dos personagens
    { id, name, icon, hp, maxHp, class, color, description, skillIds },
    // ...
  ],
  
  currentEnemy: { name, hp, maxHp, attack, defense, tier, icon },
  
  wave: 1,                                 // Onda atual
  score: 0,                                // Pontuação
  phase: 'roll' | 'select' | 'action' | 'enemyTurn',
  
  selectedCharacter: 'warrior',            // Personagem selecionado (auto-selecionado se single-player)
  selectedAction: 'pairAttack',            // Habilidade selecionada
  availableCombos: [...],                  // Habilidades ativas (do Tomo)
  
  battleLog: [                             // Log de ações
    { type: 'damage' | 'heal' | 'info', text, timestamp },
  ],
  
  gameOver: false,                         // Fim de jogo?
  victory: false,                          // Vitória?
}
```

### Nota sobre Modo Single-Character

Quando o jogador seleciona uma classe na tela de seleção:
- Apenas **1 personagem** é criado no estado `characters`
- `selectedCharacter` é automaticamente definido para essa classe
- A UI adapta o layout para mostrar "Seu Herói" em vez de "Personagens"
- O card do personagem fica centralizado e em tamanho maior
```

---

## Movimentos do Jogo

```javascript
// moves.js
rollDice(G, ctx)          // Rola dados (exceto travados)
toggleDiceLock(G, ctx, i) // Trava/destrava dado
selectCharacter(G, ctx, id) // Seleciona personagem
selectAction(G, ctx, type)  // Seleciona habilidade
executeAttack(G, ctx)     // Executa ataque
executeHeal(G, ctx)       // Executa cura
enemyTurn(G, ctx)         // Turno do inimigo
```

---

## Design System

### Paleta de Cores (Dark Fantasy)

Definida em `src/index.css` como variáveis CSS HSL:

```css
/* Backgrounds */
--bg-primary: 240 15% 6%;       /* #0f0f1a */
--bg-secondary: 240 13% 11%;    /* #1a1a2e */
--bg-card: 217 28% 17%;         /* #16213e */

/* Gold - accent principal */
--gold: 43 60% 53%;             /* #d4af37 */
--gold-light: 43 70% 70%;
--gold-dark: 43 50% 35%;

/* Cores por classe */
--red-accent: 0 72% 60%;        /* Guerreiro */
--blue-accent: 209 72% 53%;     /* Mago */
--purple-accent: 277 40% 48%;   /* Ladino */
--green-accent: 145 63% 50%;    /* Ranger */

/* Texto */
--text-primary: 33 33% 90%;     /* #f0e6d3 */
--text-secondary: 33 15% 56%;   /* #a0937d */
```

### Tipografia

| Elemento | Fonte | Tamanho | Peso |
|----------|-------|---------|------|
| Títulos | Cinzel | 36-48px | 700-900 |
| Subtítulos | Cinzel | 20-24px | 600 |
| Body | Inter | 14-16px | 400 |
| Stats | Inter | 18-24px | 600 |

### Componentes de Estilo

Definidos em `src/index.css` como classes utilitárias:

```css
.card-fantasy          /* Card com tema dark fantasy */
.btn-fantasy           /* Botão dourado primário */
.btn-fantasy-secondary /* Botão outline */
.combo-badge           /* Badge de habilidade */
.health-bar            /* Barra de HP */
.battle-log-entry      /* Entrada do log */
.text-gradient-gold    /* Texto com gradiente dourado */
```

### Animações CSS

```css
@keyframes dice-roll    /* Animação de rolagem */
@keyframes dice-bounce  /* Bounce nos dados */
@keyframes glow-pulse   /* Brilho pulsante */
@keyframes slide-up     /* Entrada slide */
@keyframes fade-in      /* Fade in */
@keyframes shake        /* Shake/tremor */
@keyframes damage-flash /* Flash vermelho */
@keyframes heal-flash   /* Flash verde */
```

---

## Status de Implementação

### ✅ Fase 1 - Fundação (COMPLETO)
- [x] Setup do projeto com Vite + React + Tailwind
- [x] Instalação e configuração do Boardgame.io
- [x] Componente de dado CSS com animação de rolagem
- [x] Estado básico do jogo
- [x] Tela principal com layout do tabuleiro
- [x] Design system completo (cores, fontes, animações)
- [x] Imagem hero gerada

### ✅ Fase 2 - Mecânica de Dados (COMPLETO)
- [x] Sistema de rolagem de 5 dados
- [x] **Dados 3D com física real (React Three Fiber + Rapier)**
- [x] Gravidade e colisão realistas
- [x] Detecção automática de habilidades via Tomos
- [x] Highlight visual de combinações disponíveis
- [x] Sistema de reroll (2 rolagens por turno)
- [x] Travamento de dados (lock/unlock)
- [x] Arena 3D com paredes e chão

### ✅ Fase 3 - Personagens e Combate (COMPLETO)
- [x] Cards dos 5 personagens com HP bars
- [x] Sistema de ataque baseado em habilidades
- [x] Sistema de cura (Clérigo)
- [x] Battle log com histórico de ações
- [x] Sistema de Tomos modular

### ✅ Fase 4 - Inimigos e Progressão (COMPLETO)
- [x] 12 inimigos em 4 tiers
- [x] Sistema de ondas progressivas
- [x] AI do inimigo com habilidades especiais via Bestiário
- [x] Tela de vitória e game over
- [x] Sistema de pontuação
- [x] Sistema de Bestiário modular (cada inimigo é um arquivo independente)
- [x] Habilidades especiais únicas por inimigo (regeneração, AOE, debuffs, etc.)
- [x] Integração do Bestiário ao game loop (moves.js)

### ✅ Fase 4.5 - Seleção de Classe (COMPLETO)
- [x] Tela de seleção de classe antes do jogo
- [x] Cards expandíveis com detalhes das habilidades
- [x] Dicas estratégicas para cada classe
- [x] Indicadores visuais de tipo de habilidade (dano/cura)
- [x] Fluxo: Title → Class Selection → Game
- [x] Personagem selecionado automaticamente no jogo
- [x] UI adaptativa para modo single-character

### ⬜ Fase 5 - Polish e Expansão (PENDENTE)
- [ ] Animações de ataque/defesa/cura (Framer Motion)
- [ ] Efeitos sonoros
- [ ] Design responsivo mobile refinado
- [ ] Tutorial interativo
- [ ] Mais classes (Paladino, Bárbaro, Druida)
- [ ] Mais habilidades por classe
- [ ] Multiplayer online (Boardgame.io Server)
- [ ] Persistência de scores (Supabase)

---

## Screenshots do Jogo

| Tela | Descrição |
|------|-----------|
| `title_screen_1.png` | Tela inicial com título e botão Start |
| `screenshot_game_start.png` | Tela de jogo no início do combate |
| `screenshot_dice_rolled.png` | Após rolar os dados |
| `screenshot_attack_resolved.png` | Resolução de um ataque |
| `game_screen_full.png` | Visão completa da tela de jogo |
| `game_screen_bottom.png` | Painel inferior com habilidades |
| `game_screen_1.png` | Estado inicial do jogo |
| `game_screen_after_roll.png` | Após rolagem de dados |
| `game-screen.png` / `game-screen-2.png` | Capturas da gameplay |

---

## Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento (localhost:5173)

# Produção
npm run build        # Build de produção (output em /dist)
npm run preview      # Preview do build de produção
```

---

## Estrutura de Pastas Detalhada

```
board-demo/
├── .qoder/                    # Configurações do Qoder IDE
├── dist/                      # Build de produção
│   ├── assets/               # Assets processados
│   ├── images/               # Imagens otimizadas
│   ├── dice-icon.svg         # Ícone do app
│   └── index.html            # Entry point
│
├── public/                    # Assets estáticos
│   ├── images/
│   │   └── hero-bg.png       # Background da tela inicial
│   └── dice-icon.svg         # Favicon
│
├── src/                       # Código fonte
│   ├── components/           # Componentes React reutilizáveis
│   │   ├── BattleLog.jsx     # Log de combate com scroll
│   │   ├── CharacterCard.jsx # Card individual de personagem
│   │   ├── CharacterRoster.jsx # Grid de personagens
│   │   ├── ComboPanel.jsx    # Painel de habilidades disponíveis
│   │   ├── PhysicsDice3D.jsx # Componente de dado individual 3D
│   │   ├── DiceArena3D.jsx   # Arena 3D de rolagem
│   │   ├── DiceTray.jsx      # Bandeja com painel integrado
│   │   └── EnemyDisplay.jsx  # Display do inimigo atual
│   │
│   ├── game/                 # Lógica do jogo (Boardgame.io)
│   │   ├── index.js          # Definição do jogo e estado inicial
│   │   ├── moves.js          # Movimentos/ações do jogador
│   │   ├── constants.js      # Wrappers de compatibilidade
│   │   ├── skill-tomes.js    # Orquestrador dos Tomos de Classes
│   │   │
│   │   ├── classes/          # 📚 TOMOS DE HABILIDADES
│   │   │   ├── utils.js      # Utilitários compartilhados
│   │   │   ├── warrior.js    # ⚔️ Tomo do Guerreiro
│   │   │   ├── mage.js       # 🔮 Tomo do Mago
│   │   │   ├── rogue.js      # 🗡️ Tomo do Ladino
│   │   │   ├── cleric.js     # ✨ Tomo do Clérigo
│   │   │   └── ranger.js     # 🏹 Tomo do Ranger
│   │   │
│   │   └── enemies/          # 📖 BESTIÁRIO DE INIMIGOS
│   │       ├── index.js      # API pública do Bestiário
│   │       ├── enemy-tomes.js # Orquestrador dos Tomos
│   │       ├── goblin.js     # 👺 Tier 1
│   │       ├── kobold.js     # 🦎 Tier 1
│   │       ├── slime.js      # 🟢 Tier 1
│   │       ├── orc.js        # 👹 Tier 2
│   │       ├── skeleton.js   # 💀 Tier 2
│   │       ├── spider.js     # 🕷️ Tier 2
│   │       ├── troll.js      # 🧌 Tier 3
│   │       ├── ogre.js       # 👤 Tier 3
│   │       ├── warlock.js    # 🧙 Tier 3
│   │       ├── dragon.js     # 🐉 Tier 4 (Boss)
│   │       ├── demon.js      # 😈 Tier 5 (Boss)
│   │       └── lich.js       # 🦴 Tier 5 (Boss)
│   │
│   ├── screens/              # Telas principais do jogo
│   │   ├── TitleScreen.jsx   # Tela inicial/menu
│   │   ├── ClassSelectionScreen.jsx # Seleção de classe inicial
│   │   ├── GameScreen.jsx    # Tela principal de gameplay
│   │   ├── VictoryScreen.jsx # Tela de vitória
│   │   └── GameOverScreen.jsx # Tela de game over
│   │
│   ├── App.jsx               # Root component + Boardgame.io client
│   ├── main.jsx              # Entry point React
│   └── index.css             # Design system (tokens, animações)
│
├── vibe_images/              # Assets gerados por IA
├── package.json              # Dependências e scripts
├── vite.config.js            # Configuração do Vite
├── tailwind.config.js        # Configuração do Tailwind
├── postcss.config.cjs        # Configuração do PostCSS
└── index.html                # Template HTML
```

---

## Comandos do Projeto

```bash
# Desenvolvimento
npm run dev          # Start dev server (localhost:5173)

# Produção
npm run build        # Build de produção
npm run preview      # Preview do build
```

---

## Referências

- **Boardgame.io**: https://boardgame.io/
- **Boardgame.io Docs**: https://boardgame.io/documentation/
- **Tailwind CSS**: https://tailwindcss.com/
- **Vite**: https://vitejs.dev/
- **React**: https://react.dev/
- **Google Fonts**: https://fonts.google.com/

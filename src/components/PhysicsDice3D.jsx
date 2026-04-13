import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, vec3, euler } from '@react-three/rapier';
import * as THREE from 'three';

// Cache de materiais para não recriar a cada render
const MATERIAL_CACHE = {
  normal: {},
  hover: {},
  locked: {},
  generic: null
};

function createDiceMaterial(value, state = 'normal') {
  if (MATERIAL_CACHE[state][value]) return MATERIAL_CACHE[state][value];

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const isLocked = state === 'locked';
  const isHovered = state === 'hover';

  ctx.fillStyle = isLocked ? '#1a0f0a' : (isHovered ? '#3a2820' : '#2a1810');
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = isLocked ? '#d4af37' : '#1a0f0a';
  ctx.lineWidth = isLocked ? 15 : 10;
  ctx.strokeRect(5, 5, 246, 246);

  if (value > 0) {
    ctx.fillStyle = isLocked ? '#e0c050' : '#d4af37';
    const dotSize = 25;
    const positions = [];

    if (value % 2 !== 0) positions.push([128, 128]);
    if (value >= 2) { positions.push([64, 64]); positions.push([192, 192]); }
    if (value >= 4) { positions.push([192, 64]); positions.push([64, 192]); }
    if (value === 6) { positions.push([64, 128]); positions.push([192, 128]); }

    positions.forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, dotSize, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    // Face com interrogação ou rúnica genérica para rolagem
    ctx.fillStyle = '#d4af37';
    ctx.font = 'bold 120px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 128, 128);
  }

  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.MeshStandardMaterial({
    map: texture,
    roughness: 0.6,
    metalness: isLocked ? 0.4 : 0.2,
  });

  MATERIAL_CACHE[state][value] = material;
  return material;
}

// Inicializa o cache
['normal', 'hover', 'locked'].forEach(state => {
  for (let i = 1; i <= 6; i++) {
    createDiceMaterial(i, state);
  }
});
MATERIAL_CACHE.generic = createDiceMaterial(0, 'normal');

export default function PhysicsDice3D({ value, index, locked, shouldRoll, onRollComplete, onClick, disabled }) {
  const rigidBodyRef = useRef(null);
  const meshRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [materials, setMaterials] = useState(() => Array(6).fill(MATERIAL_CACHE.normal[1]));
  const [isRolling, setIsRolling] = useState(false);
  const [flash, setFlash] = useState(false);
  
  // Define positions in a line for the initial tray starting points
  const startX = (index - 2) * 1.5;
  const initialPosition = [startX, 3, 0];

  useEffect(() => {
    if (shouldRoll && !locked) {
      if (rigidBodyRef.current) {
        // Reset as texturas para genéricas enquanto roda
        setMaterials(Array(6).fill(MATERIAL_CACHE.generic));
        setIsRolling(true);
        setFlash(false);
        
        // Posição inicial flutuante
        rigidBodyRef.current.setTranslation({ x: startX, y: 5 + Math.random() * 2, z: (Math.random() - 0.5) * 2 }, true);
        
        // Aplica impulso e torque aleatório
        rigidBodyRef.current.applyImpulse({
          x: (Math.random() - 0.5) * 4,
          y: (Math.random() - 0.5) * 2,
          z: (Math.random() - 0.5) * 4
        }, true);
        
        rigidBodyRef.current.applyTorqueImpulse({
          x: (Math.random() - 0.5) * 1,
          y: (Math.random() - 0.5) * 1,
          z: (Math.random() - 0.5) * 1
        }, true);
      }
    }
  }, [shouldRoll, locked, startX]);

  // Monitora a física
  useFrame(() => {
    if (isRolling && rigidBodyRef.current && meshRef.current) {
      const linVel = rigidBodyRef.current.linvel();
      const angVel = rigidBodyRef.current.angvel();
      
      const speed = Math.sqrt(linVel.x**2 + linVel.y**2 + linVel.z**2);
      const rotSpeed = Math.sqrt(angVel.x**2 + angVel.y**2 + angVel.z**2);
      
      // Se parou de se mover e girar significativamente e está perto do chão (y < 1.0)
      const pos = rigidBodyRef.current.translation();
      if (speed < 0.1 && rotSpeed < 0.1 && pos.y < 1.0) {
        setIsRolling(false);
        
        // Descobre qual face está para cima
        const q = rigidBodyRef.current.rotation();
        const objQuat = new THREE.Quaternion(q.x, q.y, q.z, q.w);
        
        const faceNormals = [
          new THREE.Vector3(1, 0, 0),  // 0: Right
          new THREE.Vector3(-1, 0, 0), // 1: Left
          new THREE.Vector3(0, 1, 0),  // 2: Top
          new THREE.Vector3(0, -1, 0), // 3: Bottom
          new THREE.Vector3(0, 0, 1),  // 4: Front
          new THREE.Vector3(0, 0, -1)  // 5: Back
        ];
        
        let upFaceIndex = 0;
        let maxY = -Infinity;
        faceNormals.forEach((n, i) => {
          const worldNorm = n.clone().applyQuaternion(objQuat);
          if (worldNorm.y > maxY) {
            maxY = worldNorm.y;
            upFaceIndex = i;
          }
        });
        
        // Atualiza os materiais: a face de cima recebe o `value`, as outras recebem números aleatórios
        const newMaterials = [];
        let usedNumbers = [value];
        const getUnusedNumber = () => {
          let n;
          do { n = Math.floor(Math.random() * 6) + 1; } while (usedNumbers.includes(n) && usedNumbers.length < 6);
          usedNumbers.push(n);
          return n;
        };

        const stateName = locked ? 'locked' : (isHovered ? 'hover' : 'normal');
        for (let i = 0; i < 6; i++) {
          if (i === upFaceIndex) {
            newMaterials.push(MATERIAL_CACHE[stateName][value]);
          } else {
            newMaterials.push(MATERIAL_CACHE[stateName][getUnusedNumber()]);
          }
        }
        
        setMaterials(newMaterials);
        setFlash(true);
        setTimeout(() => setFlash(false), 500); // Tira flash após 500ms
        
        if (onRollComplete) onRollComplete(index, value);
      }
    }
  });

  // Efeito de interatividade
  useEffect(() => {
    if (!isRolling && value > 0) {
      const stateName = locked ? 'locked' : (isHovered && !disabled ? 'hover' : 'normal');
      const newMaterials = [...materials];
      
      // Encontra a face que atualmente tem textura real e atualiza
      for(let i=0; i<6; i++) {
         if (materials[i] !== MATERIAL_CACHE.generic) {
             // Vamos descobrir qual valor estava nessa face e atualizála com o estado correto
             // Como não salvamos o valor, a lógica mais simples é remapear tudo:
             // Porém, a face up já tem o valor correto. Para simplificar, quando travamos/hover,
             // reatribuímos a face que tem o valor final (mas como não temos o array salvo, podemos guardar)
         }
      }
      
      // Forma simplificada: apenas substitui todos caso mude de estado
      // Aqui teremos que encontrar a face que está UP
      if (rigidBodyRef.current) {
        const q = rigidBodyRef.current.rotation();
        const objQuat = new THREE.Quaternion(q.x, q.y, q.z, q.w);
        const faceNormals = [
          new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0),
          new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -1, 0),
          new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1)
        ];
        let upFaceIndex = 0;
        let maxY = -Infinity;
        faceNormals.forEach((n, i) => {
          if (n.clone().applyQuaternion(objQuat).y > maxY) {
            maxY = n.clone().applyQuaternion(objQuat).y;
            upFaceIndex = i;
          }
        });
        
        const nextMaterials = materials.map((m, i) => {
          if (i === upFaceIndex) return MATERIAL_CACHE[stateName][value];
          // As outras faces não importam muito a exatidão ao dar hover, vamos assumir 1 para simplificar,
          // ou manter seus materiais. Na verdade, é melhor não reconstruir o array de texturas a menos que a face UP mude,
          // mas vamos permitir atualizar a face de cima ao travar/hover.
          return m === MATERIAL_CACHE.generic ? m : MATERIAL_CACHE[stateName][i+1 === value ? (value % 6) + 1 : i+1];
        });
        setMaterials(nextMaterials);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locked, isHovered, disabled, value, isRolling]);

  return (
    <group>
      <RigidBody
        ref={rigidBodyRef}
        position={initialPosition}
        colliders="cuboid"
        restitution={0.6}
        friction={0.8}
        linearDamping={0.5}
        angularDamping={0.5}
        type={locked ? "fixed" : "dynamic"}
        onClick={(e) => { e.stopPropagation(); if (onClick && !isRolling && !disabled) onClick(index); }}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
      >
        <mesh ref={meshRef} material={materials} castShadow receiveShadow scale={isHovered && !disabled && !locked ? 1.05 : 1}>
          <boxGeometry args={[1, 1, 1]} />
          {/* O flash aparece sutilmente ao revelar o dado */}
          {flash && (
            <mesh scale={1.1}>
              <boxGeometry args={[1, 1, 1]} />
              <meshBasicMaterial color="#d4af37" transparent opacity={0.6} blending={THREE.AdditiveBlending} />
            </mesh>
          )}
        </mesh>
      </RigidBody>
    </group>
  );
}

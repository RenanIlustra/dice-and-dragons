import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics, RigidBody } from '@react-three/rapier';
import { Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import PhysicsDice3D from './PhysicsDice3D';

function ArenaFloor() {
  return (
    <RigidBody type="fixed" restitution={0.2} friction={0.9}>
      <mesh receiveShadow position={[0, -0.5, 0]}>
        <boxGeometry args={[16, 1, 16]} />
        <meshStandardMaterial color="#1a0f0a" roughness={0.8} />
      </mesh>
    </RigidBody>
  );
}

function ArenaWalls() {
  return (
    <>
      <RigidBody type="fixed" position={[0, 2, -8]}>
        <mesh visible={false}><boxGeometry args={[16, 10, 1]} /></mesh>
      </RigidBody>
      <RigidBody type="fixed" position={[0, 2, 8]}>
        <mesh visible={false}><boxGeometry args={[16, 10, 1]} /></mesh>
      </RigidBody>
      <RigidBody type="fixed" position={[-8, 2, 0]}>
        <mesh visible={false}><boxGeometry args={[1, 10, 16]} /></mesh>
      </RigidBody>
      <RigidBody type="fixed" position={[8, 2, 0]}>
        <mesh visible={false}><boxGeometry args={[1, 10, 16]} /></mesh>
      </RigidBody>
    </>
  );
}

export default function DiceArena3D({ dice, diceLocked, shouldRoll, onRollComplete, onToggleLock, disabled }) {
  return (
    <div className="w-full h-80 sm:h-96 rounded-xl overflow-hidden border-2 border-gold-dark/30 relative shadow-inner" style={{ backgroundColor: '#0a0503' }}>
      {/* Controles Overlay */}
      <div className="absolute top-2 left-3 z-10 text-xs text-text-secondary/70 pointer-events-none select-none">
        Arraste p/ rotar | Scroll p/ zoom
      </div>

      <Canvas shadows camera={{ position: [0, 8, 8], fov: 45 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.7} color="#fff" />
          <directionalLight 
            position={[5, 10, 5]} 
            intensity={1.5} 
            color="#d4af37"
            castShadow 
            shadow-mapSize={[1024, 1024]} 
          />
          <pointLight position={[-5, 5, -5]} intensity={1.5} color="#4a90d9" />
          
          {/* Reflexos ambientais ricos */}
          <Environment preset="night" />
          
          <Physics gravity={[0, -15, 0]}>
            <ArenaFloor />
            <ArenaWalls />
            
            {dice.map((value, index) => (
              <PhysicsDice3D
                key={`dice-${index}`}
                index={index}
                value={value}
                locked={diceLocked[index]}
                shouldRoll={shouldRoll}
                onRollComplete={onRollComplete}
                onClick={onToggleLock}
                disabled={disabled}
              />
            ))}
          </Physics>

          <ContactShadows position={[0, 0.01, 0]} opacity={0.6} scale={15} blur={1.5} far={4} color="#000000" />
          
          <OrbitControls 
            makeDefault 
            minPolarAngle={Math.PI / 8} 
            maxPolarAngle={Math.PI / 2.2} 
            minDistance={5} 
            maxDistance={15} 
            enablePan={false}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

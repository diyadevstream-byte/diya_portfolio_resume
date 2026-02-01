
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, Stars, TorusKnot, Environment } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedShape = () => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.cos(time / 4) * 0.2;
    meshRef.current.rotation.y = Math.sin(time / 4) * 0.5;
    meshRef.current.position.y = Math.sin(time / 2) * 0.2;
  });

  return (
    <Float speed={3} rotationIntensity={2} floatIntensity={2}>
      <TorusKnot 
        ref={meshRef} 
        args={[1, 0.3, 128, 32]} 
        scale={1.2}
      >
        <MeshDistortMaterial
          color="#00f2ff"
          speed={3}
          distort={0.4}
          radius={1}
          metalness={0.9}
          roughness={0.1}
          emissive="#00f2ff"
          emissiveIntensity={0.5}
        />
      </TorusKnot>
      
      {/* Wireframe overlay */}
      <TorusKnot args={[1, 0.3, 128, 32]} scale={1.21}>
        <meshBasicMaterial color="#ffffff" wireframe opacity={0.05} transparent />
      </TorusKnot>
    </Float>
  );
};

const HeroScene: React.FC = () => {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#00f2ff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#7000ff" />
        <spotLight position={[0, 5, 0]} angle={0.15} penumbra={1} intensity={1} />
        
        <AnimatedShape />
        
        <Stars 
          radius={100} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={1} 
        />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default HeroScene;

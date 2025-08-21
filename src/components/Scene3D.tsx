import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, Box, Torus, PerspectiveCamera } from '@react-three/drei';
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Floating geometric shapes with neon materials
function FloatingShape({ position, color, type = 'sphere', speed = 1 }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.y += 0.01 * speed;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
    }
  });

  const material = (
    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={0.3}
      transparent
      opacity={0.8}
    />
  );

  return (
    <mesh ref={meshRef} position={position}>
      {type === 'sphere' && <sphereGeometry args={[0.5, 32, 32]} />}
      {type === 'box' && <boxGeometry args={[0.8, 0.8, 0.8]} />}
      {type === 'torus' && <torusGeometry args={[0.6, 0.2, 16, 100]} />}
      {material}
    </mesh>
  );
}

// Particle system for background
function Particles() {
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = 100;
  
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }

  useFrame(() => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.001;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={particleCount}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00ffff"
        size={0.05}
        transparent
        opacity={0.6}
      />
    </points>
  );
}

interface Scene3DProps {
  mousePosition: { x: number; y: number };
}

export default function Scene3D({ mousePosition }: Scene3DProps) {
  return (
    <Canvas
      style={{ background: 'transparent' }}
      camera={{ position: [0, 0, 10], fov: 75 }}
      gl={{ alpha: true, antialias: true }}
    >
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} color="#00ffff" intensity={1} />
      <pointLight position={[-10, -10, -10]} color="#ff006e" intensity={0.8} />
      <pointLight position={[10, -10, 10]} color="#fb8500" intensity={0.6} />

      {/* Particles */}
      <Particles />

      {/* Floating shapes */}
      <FloatingShape position={[-3, 2, -2]} color="#00ffff" type="sphere" speed={0.8} />
      <FloatingShape position={[3, -1, -1]} color="#ff006e" type="box" speed={1.2} />
      <FloatingShape position={[0, 2, -3]} color="#fb8500" type="torus" speed={1} />
      <FloatingShape position={[-2, -2, 1]} color="#00ffff" type="sphere" speed={0.6} />
      <FloatingShape position={[2, 1, 2]} color="#ff006e" type="box" speed={1.4} />

      {/* Camera controls */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={true}
        autoRotate={true}
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}
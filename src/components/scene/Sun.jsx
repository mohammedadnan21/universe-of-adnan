import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Sun() {
  const coreRef = useRef();
  const glowRef = useRef();
  const outerRef = useRef();
  const raysRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.2;
      coreRef.current.rotation.x = t * 0.1;
      const pulse = 1 + Math.sin(t * 2) * 0.05;
      coreRef.current.scale.setScalar(pulse);
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.15 + Math.sin(t * 1.5) * 0.05;
      glowRef.current.rotation.z = t * 0.05;
    }
    if (outerRef.current) {
      outerRef.current.material.opacity = 0.06 + Math.sin(t * 0.8) * 0.02;
      outerRef.current.rotation.z = -t * 0.03;
    }
    if (raysRef.current) {
      raysRef.current.rotation.z = t * 0.1;
      raysRef.current.material.opacity = 0.04 + Math.sin(t * 3) * 0.02;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          color="#FFD700"
          emissive="#FFA500"
          emissiveIntensity={3}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={glowRef}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial
          color="#FFA500"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={outerRef}>
        <sphereGeometry args={[4, 32, 32]} />
        <meshBasicMaterial
          color="#FF6B00"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={raysRef}>
        <sphereGeometry args={[6, 16, 16]} />
        <meshBasicMaterial
          color="#6C63FF"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <pointLight color="#FFA500" intensity={50} distance={80} decay={2} />
      <pointLight color="#6C63FF" intensity={20} distance={60} decay={2} />
    </group>
  );
}

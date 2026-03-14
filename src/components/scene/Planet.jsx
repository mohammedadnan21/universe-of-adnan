import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

export default function Planet({ data, onClick, isActive }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const ringRef = useRef();
  const glowRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    if (!isActive) {
      const angle = t * data.speed + data.offset;
      groupRef.current.position.x = Math.cos(angle) * data.orbitRadius;
      groupRef.current.position.z = Math.sin(angle) * data.orbitRadius;
      groupRef.current.position.y = Math.sin(angle * 0.5) * 0.8;
    }

    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.rotation.x = Math.sin(t * 0.5) * 0.1;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += 0.005;
    }

    if (glowRef.current) {
      glowRef.current.material.opacity = hovered ? 0.3 : 0.1 + Math.sin(t * 2) * 0.05;
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    const pos = groupRef.current?.position;
    if (pos) {
      onClick({ ...data, position: [pos.x, pos.y, pos.z] });
    } else {
      onClick(data);
    }
  };

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[data.size, 32, 32]} />
        <meshStandardMaterial
          color={data.color}
          emissive={data.emissive}
          emissiveIntensity={hovered ? 2 : 0.8}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      <mesh ref={glowRef}>
        <sphereGeometry args={[data.size * 1.5, 16, 16]} />
        <meshBasicMaterial
          color={data.color}
          transparent
          opacity={0.1}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 2.5, 0, 0]}>
        <ringGeometry args={[data.size * 1.4, data.size * 1.7, 64]} />
        <meshBasicMaterial
          color={data.ringColor}
          transparent
          opacity={hovered ? 0.6 : 0.2}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {hovered && (
        <Html distanceFactor={15} position={[0, data.size + 1, 0]} center>
          <div className="pointer-events-none select-none whitespace-nowrap font-orbitron text-xs tracking-widest uppercase"
            style={{
              color: data.color,
              textShadow: `0 0 10px ${data.color}, 0 0 20px ${data.color}`,
              background: 'rgba(5,8,22,0.7)',
              padding: '6px 16px',
              borderRadius: '20px',
              border: `1px solid ${data.color}40`,
            }}
          >
            {data.name}
          </div>
        </Html>
      )}
    </group>
  );
}

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Nebula() {
  const group = useRef();

  const nebulae = useMemo(() => {
    return [
      { pos: [40, 15, -60], color: '#6C63FF', scale: 30, opacity: 0.04 },
      { pos: [-50, -20, -80], color: '#9D4EDD', scale: 40, opacity: 0.03 },
      { pos: [60, -30, -100], color: '#00F5FF', scale: 35, opacity: 0.025 },
      { pos: [-30, 25, -50], color: '#FF6B6B', scale: 25, opacity: 0.02 },
    ];
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.002;
    }
  });

  return (
    <group ref={group}>
      {nebulae.map((n, i) => (
        <mesh key={i} position={n.pos}>
          <sphereGeometry args={[n.scale, 16, 16]} />
          <meshBasicMaterial
            color={n.color}
            transparent
            opacity={n.opacity}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

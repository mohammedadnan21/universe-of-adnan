import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { FRIENDS_DATA } from '../../utils/constants';
import * as THREE from 'three';

function FriendStar({ name, position, color, onClick }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime;
      ref.current.material.emissiveIntensity = hovered ? 3 : 1 + Math.sin(t * 2 + position[0]) * 0.5;
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={ref}
        onClick={(e) => { e.stopPropagation(); onClick?.(); }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
      >
        <octahedronGeometry args={[0.15, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.3, 8, 8]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={hovered ? 0.4 : 0.1}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {hovered && (
        <Html distanceFactor={10} position={[0, 0.5, 0]} center>
          <div className="pointer-events-none select-none whitespace-nowrap font-rajdhani text-sm font-semibold"
            style={{
              color: color,
              textShadow: `0 0 8px ${color}`,
              background: 'rgba(5,8,22,0.8)',
              padding: '4px 12px',
              borderRadius: '12px',
              border: `1px solid ${color}50`,
            }}
          >
            {name}
          </div>
        </Html>
      )}
    </group>
  );
}

export default function FriendsStars({ visible }) {
  const groupRef = useRef();

  const starPositions = useMemo(() => {
    const colors = ['#FF9A8B', '#FFD93D', '#00F5FF', '#6C63FF', '#9D4EDD', '#6BCB77', '#FF6B6B', '#A8E6CF'];
    return FRIENDS_DATA.map((name, i) => {
      const angle = (i / FRIENDS_DATA.length) * Math.PI * 2;
      const r = 2 + Math.random() * 2;
      const y = (Math.random() - 0.5) * 2;
      return {
        name,
        position: [Math.cos(angle) * r, y, Math.sin(angle) * r],
        color: colors[i % colors.length],
      };
    });
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  if (!visible) return null;

  return (
    <group ref={groupRef}>
      {starPositions.map((star, i) => (
        <FriendStar key={i} {...star} />
      ))}
    </group>
  );
}

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function StarField({ count = 5000 }) {
  const mesh = useRef();
  const mesh2 = useRef();

  const [positions, sizes, opacities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    const op = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 50 + Math.random() * 200;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      sz[i] = 0.1 + Math.random() * 0.4;
      op[i] = 0.3 + Math.random() * 0.7;
    }
    return [pos, sz, op];
  }, [count]);

  const [positions2, sizes2] = useMemo(() => {
    const c2 = Math.floor(count * 0.3);
    const pos = new Float32Array(c2 * 3);
    const sz = new Float32Array(c2);
    for (let i = 0; i < c2; i++) {
      const r = 30 + Math.random() * 100;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      sz[i] = 0.05 + Math.random() * 0.15;
    }
    return [pos, sz];
  }, [count]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) mesh.current.rotation.y = t * 0.005;
    if (mesh2.current) mesh2.current.rotation.y = -t * 0.003;
  });

  return (
    <>
      <points ref={mesh}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-size" count={count} array={sizes} itemSize={1} />
        </bufferGeometry>
        <pointsMaterial
          size={0.3}
          sizeAttenuation
          transparent
          opacity={0.8}
          color="#ffffff"
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points ref={mesh2}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={Math.floor(count * 0.3)} array={positions2} itemSize={3} />
          <bufferAttribute attach="attributes-size" count={Math.floor(count * 0.3)} array={sizes2} itemSize={1} />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          sizeAttenuation
          transparent
          opacity={0.5}
          color="#aaaaff"
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

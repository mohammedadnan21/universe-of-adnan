import { PLANETS } from '../../utils/constants';
import * as THREE from 'three';

export default function OrbitRings() {
  return (
    <group>
      {PLANETS.map((planet) => (
        <mesh key={planet.id} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[planet.orbitRadius - 0.02, planet.orbitRadius + 0.02, 128]} />
          <meshBasicMaterial
            color={planet.color}
            transparent
            opacity={0.08}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

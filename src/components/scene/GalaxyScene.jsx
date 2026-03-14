import { Suspense, useRef, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import StarField from './Stars';
import Nebula from './Nebula';
import Sun from './Sun';
import Planet from './Planet';
import OrbitRings from './OrbitRings';
import CameraController from './CameraController';
import { PLANETS } from '../../utils/constants';

export default function GalaxyScene({ onPlanetClick, activePlanet, introComplete }) {
  const canvasRef = useRef();

  const handlePlanetClick = useCallback((planet) => {
    onPlanetClick(planet);
  }, [onPlanetClick]);

  return (
    <Canvas
      ref={canvasRef}
      camera={{ position: [0, 0, 80], fov: 60, near: 0.1, far: 500 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        stencil: false,
        depth: true,
      }}
      dpr={[1, 1.5]}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%' }}
    >
      <color attach="background" args={['#050816']} />
      <fog attach="fog" args={['#050816', 80, 250]} />

      <ambientLight intensity={0.15} />
      <directionalLight position={[10, 10, 5]} intensity={0.3} color="#6C63FF" />

      <Suspense fallback={null}>
        <CameraController target={activePlanet} introComplete={introComplete} />
        <StarField count={6000} />
        <Nebula />
        <Sun />
        <OrbitRings />

        {PLANETS.map((planet) => (
          <Planet
            key={planet.id}
            data={planet}
            onClick={handlePlanetClick}
            isActive={activePlanet?.id === planet.id}
          />
        ))}
      </Suspense>
    </Canvas>
  );
}

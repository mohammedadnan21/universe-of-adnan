import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export default function CameraController({ target, introComplete }) {
  const { camera } = useThree();
  const controlsRef = useRef();
  const isAnimating = useRef(false);
  const animTarget = useRef(null);
  const animLook = useRef(null);

  useEffect(() => {
    if (!introComplete) {
      camera.position.set(0, 0, 80);
    }
  }, [introComplete, camera]);

  useEffect(() => {
    if (target) {
      isAnimating.current = true;
      animTarget.current = new THREE.Vector3(
        target.position[0] + 3,
        target.position[1] + 2,
        target.position[2] + 4
      );
      animLook.current = new THREE.Vector3(...target.position);
    } else {
      isAnimating.current = true;
      animTarget.current = new THREE.Vector3(0, 5, 25);
      animLook.current = new THREE.Vector3(0, 0, 0);
    }
  }, [target]);

  useFrame(() => {
    if (!isAnimating.current || !animTarget.current) return;

    camera.position.lerp(animTarget.current, 0.04);
    if (controlsRef.current && animLook.current) {
      controlsRef.current.target.lerp(animLook.current, 0.04);
    }

    const dist = camera.position.distanceTo(animTarget.current);
    if (dist < 0.05) {
      isAnimating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={true}
      enableZoom={true}
      enableRotate={true}
      enableDamping={true}
      dampingFactor={0.08}
      rotateSpeed={0.5}
      zoomSpeed={0.8}
      panSpeed={0.5}
      minDistance={3}
      maxDistance={120}
      maxPolarAngle={Math.PI * 0.85}
      minPolarAngle={Math.PI * 0.15}
      touches={{
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN,
      }}
      mouseButtons={{
        LEFT: THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.PAN,
      }}
    />
  );
}

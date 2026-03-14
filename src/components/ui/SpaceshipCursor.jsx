import { useState, useEffect, useRef, useCallback } from 'react';

export default function SpaceshipCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState([]);
  const trailRef = useRef([]);
  const frameRef = useRef();

  const handleMouseMove = useCallback((e) => {
    const newPos = { x: e.clientX, y: e.clientY };
    setPos(newPos);
    trailRef.current = [
      { ...newPos, id: Date.now() },
      ...trailRef.current.slice(0, 12),
    ];
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);

    const updateTrail = () => {
      setTrail([...trailRef.current]);
      trailRef.current = trailRef.current.slice(0, 10);
      frameRef.current = requestAnimationFrame(updateTrail);
    };
    frameRef.current = requestAnimationFrame(updateTrail);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, [handleMouseMove]);

  const isMobile = typeof window !== 'undefined' && ('ontouchstart' in window);
  if (isMobile) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[200]">
      {trail.map((t, i) => (
        <div
          key={t.id}
          className="absolute rounded-full"
          style={{
            left: t.x - 2,
            top: t.y - 2,
            width: 4 - i * 0.3,
            height: 4 - i * 0.3,
            background: `rgba(0, 245, 255, ${0.5 - i * 0.04})`,
            boxShadow: `0 0 ${6 - i}px rgba(0, 245, 255, ${0.3 - i * 0.02})`,
          }}
        />
      ))}
      <div
        className="absolute"
        style={{
          left: pos.x - 8,
          top: pos.y - 8,
          width: 16,
          height: 16,
        }}
      >
        <svg viewBox="0 0 24 24" width="16" height="16">
          <path
            d="M12 2L8 10L2 12L8 14L12 22L16 14L22 12L16 10L12 2Z"
            fill="#00F5FF"
            stroke="#6C63FF"
            strokeWidth="0.5"
            filter="drop-shadow(0 0 4px #00F5FF)"
          />
        </svg>
      </div>
    </div>
  );
}

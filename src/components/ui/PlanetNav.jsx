import { motion } from 'framer-motion';
import { PLANETS } from '../../utils/constants';

export default function PlanetNav({ activePlanet, onPlanetClick, onBackToOrbit }) {
  return (
    <>
      {/* Planet navigation dots */}
      <motion.div
        className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        {PLANETS.map((planet) => (
          <motion.button
            key={planet.id}
            className="group relative flex items-center justify-end"
            onClick={() => {
              const angle = planet.offset;
              const pos = [
                Math.cos(angle) * planet.orbitRadius,
                0,
                Math.sin(angle) * planet.orbitRadius,
              ];
              onPlanetClick({ ...planet, position: pos });
            }}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="absolute right-8 whitespace-nowrap font-rajdhani text-xs tracking-wider opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ color: planet.color }}
            >
              {planet.name}
            </span>
            <div
              className="w-3 h-3 rounded-full transition-all duration-300"
              style={{
                background: activePlanet?.id === planet.id ? planet.color : 'transparent',
                border: `2px solid ${planet.color}`,
                boxShadow: activePlanet?.id === planet.id ? `0 0 10px ${planet.color}` : 'none',
              }}
            />
          </motion.button>
        ))}
      </motion.div>

      {/* Back to orbit button */}
      {activePlanet && (
        <motion.button
          className="fixed top-6 right-6 z-50 font-orbitron text-xs tracking-widest uppercase px-5 py-2.5 rounded-full"
          style={{
            background: 'rgba(5, 8, 22, 0.8)',
            border: '1px solid rgba(108, 99, 255, 0.4)',
            color: '#6C63FF',
            boxShadow: '0 0 20px rgba(108, 99, 255, 0.2)',
          }}
          onClick={onBackToOrbit}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          whileHover={{
            boxShadow: '0 0 30px rgba(108, 99, 255, 0.4)',
            borderColor: 'rgba(108, 99, 255, 0.8)',
          }}
        >
          ← Back to Orbit
        </motion.button>
      )}
    </>
  );
}

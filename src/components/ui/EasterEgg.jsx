import { motion, AnimatePresence } from 'framer-motion';

export default function EasterEgg({ triggered, showVision, onReset }) {
  return (
    <AnimatePresence>
      {triggered && !showVision && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0"
            animate={{
              x: [0, -5, 5, -3, 3, 0],
              y: [0, 3, -3, 5, -5, 0],
            }}
            transition={{ duration: 0.5, repeat: 3 }}
            style={{ background: '#050816' }}
          />
          <motion.div
            className="absolute w-[200vw] h-[200vw] rounded-full"
            style={{
              background: 'radial-gradient(circle, transparent 0%, #000000 30%, #050816 60%)',
            }}
            initial={{ scale: 0 }}
            animate={{ scale: [0, 0.5, 3] }}
            transition={{ duration: 2, ease: 'easeIn' }}
          />
          <motion.div
            className="absolute w-40 h-40 rounded-full"
            style={{
              background: 'radial-gradient(circle, #6C63FF20 0%, #000 40%, transparent 70%)',
              boxShadow: '0 0 100px #6C63FF, 0 0 200px #9D4EDD',
            }}
            animate={{
              scale: [1, 3, 0],
              rotate: [0, 720],
            }}
            transition={{ duration: 2 }}
          />
        </motion.div>
      )}

      {showVision && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-center justify-center"
          style={{ background: '#050816' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 80 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-white"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{ opacity: [0.2, 0.8, 0.2] }}
                transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
              />
            ))}
          </div>

          <motion.div
            className="relative z-10 text-center px-6 max-w-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.h1
              className="font-orbitron text-3xl md:text-5xl font-bold mb-8"
              style={{
                background: 'linear-gradient(135deg, #6C63FF, #00F5FF, #9D4EDD)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 30px rgba(108, 99, 255, 0.5))',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: 'spring' }}
            >
              Future Vision
            </motion.h1>

            <motion.p
              className="font-exo text-lg md:text-xl text-white/80 leading-relaxed mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              Building global startups. Innovating with AI.<br />
              Creating impact worldwide.
            </motion.p>

            <motion.button
              className="font-orbitron text-sm tracking-widest uppercase px-8 py-3 rounded-full"
              style={{
                background: 'linear-gradient(135deg, rgba(108, 99, 255, 0.2), rgba(0, 245, 255, 0.15))',
                border: '1px solid rgba(108, 99, 255, 0.5)',
                color: '#00F5FF',
                boxShadow: '0 0 30px rgba(108, 99, 255, 0.3)',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 50px rgba(108, 99, 255, 0.5)',
              }}
              whileTap={{ scale: 0.95 }}
              onClick={onReset}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              Return to Galaxy ←
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase(1), 1500);
    const timer2 = setTimeout(() => setPhase(2), 4000);
    const timer3 = setTimeout(() => setPhase(3), 6500);
    const timer4 = setTimeout(() => {
      setPhase(4);
      onComplete();
    }, 8000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => Math.min(p + 1, 100));
    }, 70);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {phase < 4 && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{ background: '#050816' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
        >
          {/* Animated stars in background */}
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 100 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  width: Math.random() * 3 + 1,
                  height: Math.random() * 3 + 1,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 0.8, 0.3, 0.8],
                  scale: phase >= 1 ? 1 : 0,
                }}
                transition={{
                  duration: 2,
                  delay: Math.random() * 2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
              />
            ))}
          </div>

          <motion.div className="relative z-10 flex flex-col items-center gap-8">
            <AnimatePresence mode="wait">
              {phase === 0 && (
                <motion.h1
                  key="loading"
                  className="font-orbitron text-2xl md:text-4xl tracking-[0.3em] uppercase"
                  style={{ color: '#6C63FF' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.8 }}
                >
                  Loading Universe...
                </motion.h1>
              )}

              {phase === 1 && (
                <motion.div
                  key="forming"
                  className="flex flex-col items-center gap-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <motion.div
                    className="w-32 h-32 rounded-full"
                    style={{
                      background: 'radial-gradient(circle, #FFA500 0%, #FF6B00 40%, transparent 70%)',
                      boxShadow: '0 0 60px #FFA500, 0 0 120px #FF6B0080',
                    }}
                    animate={{
                      scale: [1, 1.2, 1],
                      boxShadow: [
                        '0 0 60px #FFA500, 0 0 120px #FF6B0080',
                        '0 0 100px #FFA500, 0 0 200px #FF6B0080',
                        '0 0 60px #FFA500, 0 0 120px #FF6B0080',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <h2 className="font-orbitron text-lg md:text-xl tracking-[0.2em] text-white/70">
                    Forming Galaxy...
                  </h2>
                </motion.div>
              )}

              {phase >= 2 && (
                <motion.div
                  key="welcome"
                  className="flex flex-col items-center gap-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.2 }}
                  transition={{ duration: 1 }}
                >
                  <motion.h1
                    className="font-orbitron text-xl md:text-3xl lg:text-5xl text-center tracking-wider glow-text"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                  >
                    Welcome to the Universe of
                  </motion.h1>
                  <motion.h2
                    className="font-orbitron text-2xl md:text-4xl lg:text-6xl font-bold tracking-[0.2em]"
                    style={{
                      background: 'linear-gradient(135deg, #6C63FF, #00F5FF, #9D4EDD)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      filter: 'drop-shadow(0 0 30px rgba(108, 99, 255, 0.5))',
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                  >
                    Mohammed Adnan
                  </motion.h2>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              className="w-64 md:w-80 h-1 rounded-full overflow-hidden"
              style={{ background: 'rgba(108, 99, 255, 0.2)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #6C63FF, #00F5FF)',
                  width: `${progress}%`,
                  boxShadow: '0 0 10px #6C63FF, 0 0 20px #00F5FF',
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { motion } from 'framer-motion';
import { PROFILE } from '../../utils/constants';

export default function CorePanel({ visible }) {
  if (!visible) return null;

  return (
    <motion.div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 glass-panel rounded-2xl px-8 py-6 text-center max-w-lg"
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 40, scale: 0.9 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <motion.h1
        className="font-orbitron text-xl md:text-2xl font-bold mb-1"
        style={{
          background: 'linear-gradient(135deg, #6C63FF, #00F5FF)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {PROFILE.name}
      </motion.h1>

      <motion.p
        className="font-rajdhani text-sm text-white/70 tracking-wider mb-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {PROFILE.title}
      </motion.p>

      <motion.div
        className="flex flex-wrap justify-center gap-2 text-xs font-exo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <span className="px-3 py-1 rounded-full" style={{ background: 'rgba(108, 99, 255, 0.2)', border: '1px solid rgba(108, 99, 255, 0.3)' }}>
          🎓 {PROFILE.university}
        </span>
        <span className="px-3 py-1 rounded-full" style={{ background: 'rgba(0, 245, 255, 0.15)', border: '1px solid rgba(0, 245, 255, 0.3)' }}>
          💼 {PROFILE.role}
        </span>
        <span className="px-3 py-1 rounded-full" style={{ background: 'rgba(157, 78, 221, 0.2)', border: '1px solid rgba(157, 78, 221, 0.3)' }}>
          🏢 {PROFILE.company}
        </span>
      </motion.div>
    </motion.div>
  );
}

import { motion } from 'framer-motion';
import { ABOUT_DATA } from '../../utils/constants';

export default function AboutPanel() {
  return (
    <motion.div
      className="fixed inset-0 z-30 flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="glass-panel rounded-2xl p-6 md:p-8 max-w-3xl max-h-[80vh] overflow-y-auto custom-scrollbar w-full"
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        transition={{ type: 'spring', damping: 25, stiffness: 120 }}
      >
        <motion.h2
          className="font-orbitron text-2xl md:text-3xl font-bold mb-6"
          style={{
            background: 'linear-gradient(135deg, #6C63FF, #00F5FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="space-y-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {ABOUT_DATA.story.split('\n\n').map((para, i) => (
            <motion.p
              key={i}
              className="font-exo text-sm md:text-base text-white/80 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.15 }}
            >
              {para}
            </motion.p>
          ))}
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="holo-card rounded-xl p-4">
            <h3 className="font-orbitron text-xs tracking-widest text-[#00F5FF] mb-3 uppercase">Details</h3>
            <p className="font-rajdhani text-sm text-white/70">
              <span className="text-white/50">Birthday: </span>{ABOUT_DATA.birthday}
            </p>
          </div>

          <div className="holo-card rounded-xl p-4">
            <h3 className="font-orbitron text-xs tracking-widest text-[#9D4EDD] mb-3 uppercase">Family</h3>
            <div className="space-y-1 font-rajdhani text-sm text-white/70">
              <p><span className="text-white/50">Father: </span>{ABOUT_DATA.family.father}</p>
              <p><span className="text-white/50">Mother: </span>{ABOUT_DATA.family.mother}</p>
              <p><span className="text-white/50">Sister: </span>{ABOUT_DATA.family.sister}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

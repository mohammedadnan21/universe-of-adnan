import { motion } from 'framer-motion';
import { FRIENDS_DATA } from '../../utils/constants';

const starColors = ['#FF9A8B', '#FFD93D', '#00F5FF', '#6C63FF', '#9D4EDD', '#6BCB77', '#FF6B6B', '#A8E6CF'];

export default function FriendsPanel() {
  return (
    <motion.div
      className="fixed inset-0 z-30 flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="glass-panel rounded-2xl p-6 md:p-8 max-w-2xl max-h-[80vh] overflow-y-auto custom-scrollbar w-full"
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        transition={{ type: 'spring', damping: 25, stiffness: 120 }}
      >
        <motion.h2
          className="font-orbitron text-2xl md:text-3xl font-bold mb-2"
          style={{
            background: 'linear-gradient(135deg, #FF9A8B, #FFD93D, #00F5FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          Friends Galaxy
        </motion.h2>

        <motion.p
          className="font-rajdhani text-sm text-white/50 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          A constellation of amazing people
        </motion.p>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
          {FRIENDS_DATA.map((friend, i) => {
            const color = starColors[i % starColors.length];
            return (
              <motion.div
                key={friend}
                className="flex flex-col items-center gap-2 p-3 rounded-xl"
                style={{
                  background: `${color}08`,
                  border: `1px solid ${color}20`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.06, type: 'spring', damping: 15 }}
                whileHover={{
                  scale: 1.1,
                  boxShadow: `0 0 20px ${color}30`,
                  borderColor: `${color}50`,
                }}
              >
                <motion.div
                  className="w-3 h-3"
                  animate={{
                    rotate: 360,
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    rotate: { duration: 3 + i * 0.2, repeat: Infinity, ease: 'linear' },
                    scale: { duration: 2 + i * 0.1, repeat: Infinity },
                  }}
                >
                  <svg viewBox="0 0 24 24" fill={color}>
                    <path d="M12 2L8 10L2 12L8 14L12 22L16 14L22 12L16 10L12 2Z" />
                  </svg>
                </motion.div>
                <span className="font-rajdhani text-xs text-center text-white/70 leading-tight">{friend}</span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

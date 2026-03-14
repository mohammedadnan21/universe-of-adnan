import { motion } from 'framer-motion';

export default function AudioToggle({ playing, onToggle }) {
  return (
    <motion.button
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center"
      style={{
        background: 'rgba(5, 8, 22, 0.7)',
        border: `1px solid ${playing ? 'rgba(0, 245, 255, 0.5)' : 'rgba(108, 99, 255, 0.3)'}`,
        boxShadow: playing
          ? '0 0 20px rgba(0, 245, 255, 0.3)'
          : '0 0 10px rgba(108, 99, 255, 0.1)',
      }}
      onClick={onToggle}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      title={playing ? 'Pause Music' : 'Play Music'}
    >
      {playing ? (
        <div className="flex items-end gap-[2px] h-4">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="w-[3px] rounded-full"
              style={{ background: '#00F5FF' }}
              animate={{
                height: ['6px', '16px', '8px', '14px', '6px'],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}
        </div>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6C63FF" strokeWidth="2">
          <polygon points="5 3 19 12 5 21 5 3" fill="#6C63FF" />
        </svg>
      )}
    </motion.button>
  );
}

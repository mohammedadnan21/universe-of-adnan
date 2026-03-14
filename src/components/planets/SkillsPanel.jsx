import { motion } from 'framer-motion';
import { SKILLS_DATA } from '../../utils/constants';

function SkillCategory({ data, delay }) {
  return (
    <motion.div
      className="holo-card rounded-xl p-5"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, type: 'spring', damping: 20 }}
    >
      <h3
        className="font-orbitron text-sm font-bold mb-4 tracking-wider"
        style={{ color: data.color }}
      >
        {data.title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {data.items.map((skill, i) => (
          <motion.span
            key={i}
            className="font-rajdhani text-sm px-3 py-1.5 rounded-full text-white/80"
            style={{
              background: `${data.color}12`,
              border: `1px solid ${data.color}30`,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: delay + 0.1 + i * 0.05 }}
            whileHover={{
              scale: 1.05,
              boxShadow: `0 0 15px ${data.color}40`,
              borderColor: `${data.color}60`,
            }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function SkillsPanel() {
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
          className="font-orbitron text-2xl md:text-3xl font-bold mb-8"
          style={{
            background: 'linear-gradient(135deg, #9D4EDD, #00F5FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          Skills
        </motion.h2>

        <div className="space-y-4">
          <SkillCategory data={SKILLS_DATA.technical} delay={0.3} />
          <SkillCategory data={SKILLS_DATA.creative} delay={0.5} />
          <SkillCategory data={SKILLS_DATA.athletics} delay={0.7} />
        </div>
      </motion.div>
    </motion.div>
  );
}

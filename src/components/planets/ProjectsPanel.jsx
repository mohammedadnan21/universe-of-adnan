import { motion } from 'framer-motion';
import { PROJECTS_DATA } from '../../utils/constants';

export default function ProjectsPanel() {
  return (
    <motion.div
      className="fixed inset-0 z-30 flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="glass-panel rounded-2xl p-6 md:p-8 max-w-4xl max-h-[80vh] overflow-y-auto custom-scrollbar w-full"
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        transition={{ type: 'spring', damping: 25, stiffness: 120 }}
      >
        <motion.h2
          className="font-orbitron text-2xl md:text-3xl font-bold mb-8"
          style={{
            background: 'linear-gradient(135deg, #00F5FF, #6C63FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS_DATA.map((project, i) => (
            <motion.div
              key={i}
              className="holo-card rounded-xl p-5 flex flex-col"
              initial={{ opacity: 0, y: 30, rotateY: -15 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ delay: 0.3 + i * 0.2, type: 'spring', damping: 20 }}
              style={{ borderColor: `${project.color}30` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-orbitron text-[10px] tracking-widest uppercase px-2 py-1 rounded-full"
                  style={{ color: project.color, background: `${project.color}15`, border: `1px solid ${project.color}30` }}
                >
                  {project.year}
                </span>
                <div className="w-2 h-2 rounded-full" style={{ background: project.color, boxShadow: `0 0 8px ${project.color}` }} />
              </div>

              <h3 className="font-orbitron text-sm font-bold text-white mb-3 leading-snug">{project.title}</h3>
              <p className="font-exo text-xs text-white/60 leading-relaxed mb-4 flex-1">{project.description}</p>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t, j) => (
                  <span key={j} className="font-rajdhani text-[10px] px-2 py-0.5 rounded-full text-white/60"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

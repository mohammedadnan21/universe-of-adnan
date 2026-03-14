import { motion } from 'framer-motion';

export default function InternshipPanel() {
  const images = [
    { src: '/images/internship/redhat1.jpg', caption: 'Red Hat Office' },
    { src: '/images/internship/redhat2.jpg', caption: 'Work Desk' },
  ];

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
            background: 'linear-gradient(135deg, #FF6B6B, #FFD93D)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          Internship
        </motion.h2>

        <motion.div
          className="holo-card rounded-xl p-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(255, 107, 107, 0.15)', border: '1px solid rgba(255, 107, 107, 0.3)' }}
            >
              <span className="text-2xl">🎩</span>
            </div>
            <div>
              <h3 className="font-orbitron text-base font-bold text-white mb-1">DevOps Engineer Intern</h3>
              <p className="font-rajdhani text-lg font-semibold" style={{ color: '#FF6B6B' }}>Red Hat</p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div>
              <h4 className="font-orbitron text-[10px] tracking-widest uppercase text-white/50 mb-2">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {['OpenShift', 'Kata Containers', 'Cloud Native', 'Kubernetes', 'DevOps'].map((tech, i) => (
                  <motion.span
                    key={i}
                    className="font-rajdhani text-sm px-3 py-1 rounded-full text-white/80"
                    style={{ background: 'rgba(255, 107, 107, 0.12)', border: '1px solid rgba(255, 107, 107, 0.25)' }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className="holo-card rounded-xl overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.15 }}
            >
              <div className="aspect-video bg-gradient-to-br from-[#FF6B6B10] to-[#FFD93D10] flex items-center justify-center">
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `<div class="flex flex-col items-center justify-center h-full gap-2"><span class="text-3xl">🏢</span><span class="font-rajdhani text-sm text-white/40">${img.caption}</span></div>`;
                  }}
                />
              </div>
              <div className="p-3">
                <p className="font-rajdhani text-sm text-white/60">{img.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

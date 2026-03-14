import { motion } from 'framer-motion';

export default function CreatorPanel() {
  const videos = [
    { id: '1', title: 'Latest Video', thumbnail: '/images/creator/youtube.jpg' },
    { id: '2', title: 'Studio Tour', thumbnail: '/images/creator/studio.jpg' },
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
          className="font-orbitron text-2xl md:text-3xl font-bold mb-2"
          style={{
            background: 'linear-gradient(135deg, #FFD93D, #FF6B6B)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          Content Creator
        </motion.h2>

        <motion.p
          className="font-rajdhani text-base text-white/60 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Channel: <span className="text-[#FFD93D] font-semibold">Mohammed Adnan</span>
        </motion.p>

        <motion.div
          className="holo-card rounded-xl p-5 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(255, 0, 0, 0.15)', border: '1px solid rgba(255, 0, 0, 0.3)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#FF0000">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </div>
            <div>
              <h3 className="font-orbitron text-sm font-bold text-white">Mohammed Adnan</h3>
              <p className="font-rajdhani text-sm text-white/50">@mohammed_adnan777</p>
            </div>
            <a
              href="https://youtube.com/@mohammed_adnan777"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto font-orbitron text-[10px] tracking-widest uppercase px-4 py-2 rounded-full transition-all"
              style={{
                background: 'rgba(255, 0, 0, 0.15)',
                border: '1px solid rgba(255, 0, 0, 0.3)',
                color: '#FF4444',
              }}
            >
              Subscribe
            </a>
          </div>
        </motion.div>

        <h3 className="font-orbitron text-xs tracking-widest text-white/50 uppercase mb-4">Media Wall</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {videos.map((video, i) => (
            <motion.div
              key={video.id}
              className="holo-card rounded-xl overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.15 }}
            >
              <div className="aspect-video relative bg-gradient-to-br from-[#FFD93D10] to-[#FF6B6B10] flex items-center justify-center">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `<div class="flex flex-col items-center justify-center h-full gap-2"><span class="text-4xl">🎬</span><span class="font-rajdhani text-sm text-white/40">${video.title}</span></div>`;
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center bg-red-600/80">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-3">
                <p className="font-rajdhani text-sm text-white/70">{video.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

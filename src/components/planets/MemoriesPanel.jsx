import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MEMORIES_DATA } from '../../utils/constants';

function ImageViewer({ image, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="max-w-4xl max-h-[90vh] relative"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ type: 'spring', damping: 25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.caption}
          className="max-w-full max-h-[80vh] object-contain rounded-xl"
          style={{ boxShadow: '0 0 40px rgba(108, 99, 255, 0.3)' }}
          onError={(e) => {
            e.target.src = '';
            e.target.alt = 'Image not available';
            e.target.className = 'w-64 h-48 bg-gradient-to-br from-[#6C63FF20] to-[#00F5FF20] rounded-xl flex items-center justify-center';
          }}
        />
        <p className="text-center font-rajdhani text-lg text-white/80 mt-4">{image.caption}</p>
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 font-orbitron text-xs text-white/60 hover:text-white"
        >
          ✕ Close
        </button>
      </motion.div>
    </motion.div>
  );
}

function MemoryCategory({ category, data, delay }) {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <motion.div
        className="holo-card rounded-xl p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">{data.emoji}</span>
          <h3 className="font-orbitron text-sm font-bold text-white">{data.title}</h3>
        </div>
        {data.caption && (
          <p className="font-rajdhani text-xs text-white/50 mb-3 italic">{data.caption}</p>
        )}
        <div className="grid grid-cols-3 gap-2">
          {data.images.map((img, i) => (
            <motion.div
              key={i}
              className="aspect-square rounded-lg overflow-hidden cursor-pointer relative group"
              style={{
                background: 'linear-gradient(135deg, rgba(108, 99, 255, 0.1), rgba(0, 245, 255, 0.05))',
                border: '1px solid rgba(108, 99, 255, 0.15)',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 20px rgba(108, 99, 255, 0.3)',
              }}
              onClick={() => setSelectedImage(img)}
            >
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML += `<div class="absolute inset-0 flex items-center justify-center"><span class="font-rajdhani text-[10px] text-white/30 text-center px-1">${img.caption}</span></div>`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-1.5">
                <span className="font-rajdhani text-[10px] text-white/80">{img.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedImage && <ImageViewer image={selectedImage} onClose={() => setSelectedImage(null)} />}
      </AnimatePresence>
    </>
  );
}

export default function MemoriesPanel() {
  const categories = Object.entries(MEMORIES_DATA);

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
            background: 'linear-gradient(135deg, #A8E6CF, #6C63FF, #9D4EDD)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          Memories
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categories.map(([key, data], i) => (
            <MemoryCategory key={key} category={key} data={data} delay={0.3 + i * 0.12} />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

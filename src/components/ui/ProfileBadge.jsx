import { motion } from 'framer-motion';

export default function ProfileBadge() {
  return (
    <motion.div
      className="fixed top-6 left-6 z-50 flex items-center gap-3"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      <div
        className="w-14 h-14 rounded-full overflow-hidden border-2 flex-shrink-0"
        style={{
          borderColor: '#6C63FF',
          boxShadow: '0 0 15px rgba(108, 99, 255, 0.5), 0 0 30px rgba(108, 99, 255, 0.2)',
        }}
      >
        <img
          src="/images/adnan-profile.jpg"
          alt="Mohammed Adnan"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentElement.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-[#6C63FF] to-[#9D4EDD] flex items-center justify-center font-orbitron text-lg font-bold">MA</div>';
          }}
        />
      </div>
      <div className="hidden md:block">
        <p className="font-orbitron text-xs tracking-widest text-white/80">UNIVERSE OF</p>
        <p className="font-orbitron text-sm font-bold glow-text">ADNAN</p>
      </div>
    </motion.div>
  );
}

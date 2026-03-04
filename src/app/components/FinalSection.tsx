'use client';
import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

function StarField() {
  return (
    <>
      {[...Array(60)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full star"
          style={{
            width: `${(i % 3) + 1}px`,
            height: `${(i % 3) + 1}px`,
            left: `${(i * 1.67) % 100}%`,
            top: `${(i * 2.31) % 90}%`,
            opacity: 0.6,
            animation: `twinkle ${(i % 4) + 2}s ease-in-out infinite`,
            animationDelay: `${(i * 0.2) % 4}s`,
          }}
        />
      ))}
      {/* Shooting stars */}
      {[...Array(3)].map((_, i) => (
        <div
          key={`shoot-${i}`}
          className="absolute h-px opacity-50"
          style={{
            width: '80px',
            background: 'linear-gradient(90deg, white, transparent)',
            top: `${20 + i * 15}%`,
            left: `${10 + i * 25}%`,
            animation: `shimmer 4s linear infinite`,
            animationDelay: `${i * 2}s`,
          }}
        />
      ))}
    </>
  );
}

export default function FinalSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [showModal, setShowModal] = useState(false);

  const handleSurprise = () => {
    const colors = ['#FDE2E4', '#FAD2E1', '#E2E2FF', '#FFFDF9', '#C5A059'];
    confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 }, colors });
    setShowModal(true);
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-32 px-6"
      style={{
        background: 'radial-gradient(ellipse at top, #1A1A2E 0%, #0F0F1A 60%, #050510 100%)',
      }}
    >
      <StarField />

      {/* Atmospheric glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80%] h-[80%] rounded-[50%] opacity-10 bg-pink-500/20 blur-[120px] animate-pulse" />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.5 }}
          className="mb-12"
        >
          <span className="text-pink-100/30 text-xs tracking-[0.8em] uppercase mb-8 block font-light">Endless Love</span>
          <h2 className="font-script text-8xl md:text-[9rem] mb-12 text-pink-100/60 leading-tight"
            style={{ textShadow: '0 0 40px rgba(255,255,255,0.05)' }}
          >
            Always Yours
          </h2>
          <div className="w-16 h-px mx-auto bg-white/10 mb-12" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="space-y-8 mb-20"
        >
          <p className="font-serif text-2xl md:text-3xl text-pink-100/40 italic font-extralight tracking-widest leading-relaxed">
            I promise to stand by you in every chapter.
          </p>
          <p className="font-serif text-xl md:text-2xl text-white/20 font-light tracking-[0.3em] uppercase">
            Today • Tomorrow • Forever
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 1 }}
          onClick={handleSurprise}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-12 py-5 rounded-full text-xs tracking-[0.4em] font-semibold uppercase relative overflow-hidden group"
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.5)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <span className="relative z-10 transition-colors duration-500 group-hover:text-white">✨ Reveal the Promise</span>
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.button>
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 40 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-morphism max-w-lg w-full p-16 text-center relative"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-200/20 to-transparent" />
              
              <p className="font-script text-5xl md:text-6xl text-pink-100/60 mb-10 leading-relaxed">
                I fell in love with you once…
              </p>
              <p className="font-serif text-lg text-white/30 italic tracking-widest leading-relaxed mb-12">
                and I choose you every single day.
              </p>

              <div className="w-12 h-px mx-auto bg-white/10 mb-10" />

              <p className="font-script text-4xl text-pink-100/30">
                Salsabil
              </p>

              <button
                onClick={() => setShowModal(false)}
                className="mt-12 text-[10px] tracking-[0.3em] font-bold text-white/20 uppercase hover:text-white/40 transition-colors"
              >
                Close Moment
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}


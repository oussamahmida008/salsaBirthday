'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const notes = [
  "You are my favorite thought. ♥",
  "The girl who made my world beautiful.",
  "Your smile is my sunrise. ✧",
  "Blessed to be yours, Salsabil.",
  "A heart like yours is a rare gem.",
  "I see my future in your eyes. ∞",
];

export default function LoveNotes() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) setVisible(true);
      else setVisible(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nextNote = () => {
    setKey((prev) => prev + 1);
    setIndex((prev) => (prev + 1) % notes.length);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="fixed bottom-10 left-6 z-[999] group pointer-events-auto"
        >
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            onClick={nextNote}
            className="glass-morphism p-8 cursor-pointer relative overflow-hidden group min-w-[240px]"
            style={{ 
              borderRadius: '24px 24px 24px 4px',
              border: '1px solid rgba(255,255,255,0.1)'
            }}
          >
            {/* Soft pulse effect */}
            <div className="absolute inset-0 bg-pink-100/5 animate-pulse pointer-events-none" />
            
            <div className="relative z-10">
              <span className="text-pink-300 text-[10px] tracking-[0.4em] uppercase mb-4 block opacity-50 font-bold">Note for Her</span>
              <p className="font-script text-3xl text-pink-900/40 select-none leading-relaxed">
                {notes[index]}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-[10px] text-pink-900/20 uppercase tracking-widest font-light">Tap for more</span>
                <motion.span 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="text-pink-200/40 text-sm"
                >
                  ♥
                </motion.span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

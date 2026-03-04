'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const particles = useRef<{ left: string; bottom: string; fontSize: string; delay: string; duration: string; char: string; color: string }[]>([]);

  useEffect(() => {
    particles.current = Array.from({ length: 25 }, (_, i) => ({
      left: `${(i * 4) % 100}%`,
      bottom: `${Math.random() * 20}%`,
      fontSize: `${(i % 3) * 12 + 10}px`,
      delay: `${(i * 0.5) % 8}s`,
      duration: `${10 + (i % 5)}s`,
      char: i % 3 === 0 ? '♥' : i % 3 === 1 ? '✧' : 'ʚïɞ',
      color: i % 2 === 0 ? 'var(--blush-deep)' : 'var(--gold)',
    }));
    setMounted(true);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FFF1F2 0%, #FAFAFF 50%, #FFF1F2 100%)',
      }}
    >
      {/* Cinematic light washes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] rounded-full opacity-30 animate-pulse"
          style={{ background: 'radial-gradient(circle, var(--blush), transparent)', filter: 'blur(100px)' }} />
        <div className="absolute -bottom-[10%] -right-[10%] w-[60%] h-[60%] rounded-full opacity-20 animate-pulse"
          style={{ background: 'radial-gradient(circle, var(--lavender), transparent)', filter: 'blur(100px)' }} />
      </div>

      {/* Floating dreamy particles */}
      {mounted && particles.current.map((p, i) => (
        <div
          key={i}
          className="absolute pointer-events-none select-none animate-float-dreamy"
          style={{
            left: p.left,
            bottom: p.bottom,
            fontSize: p.fontSize,
            opacity: 0.15,
            color: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          {p.char}
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="mb-8"
        >
          <span className="text-pink-900/40 text-xs tracking-[0.6em] uppercase font-semibold">
            ✦ For My Eternal Love ✦
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 0.4, ease: 'easeOut' }}
          className="font-script text-8xl md:text-[10rem] mb-8 leading-[0.8] text-pink-900/60 transition-all duration-1000"
          style={{ textShadow: '0 10px 30px rgba(0,0,0,0.02)' }}
        >
          Salsabil Grissi
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1 }}
          className="mb-12"
        >
          <span className="font-serif text-3xl md:text-4xl text-pink-900/30 italic font-light tracking-widest">
            HAPPY 24<sup>TH</sup> BIRTHDAY
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 1.5 }}
          className="space-y-6"
        >
          <p className="font-serif text-2xl md:text-3xl text-gray-400 font-extralight tracking-widest italic opacity-80">
            Every day is a celebration of you.
          </p>
          <div className="w-12 h-px bg-pink-900/10 mx-auto" />
          <p className="font-serif text-xl md:text-2xl text-pink-900/40 font-light tracking-widest italic uppercase">
            My Beautiful Nurse
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="mt-16 flex justify-center"
        >
          <div className="flex flex-col items-center text-pink-300 opacity-60 animate-bounce">
            <span className="text-2xl">↓</span>
            <span className="text-xs tracking-widest mt-1">SCROLL</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

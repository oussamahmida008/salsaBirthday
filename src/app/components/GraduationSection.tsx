'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

function GoldenSparkle({ style }: { style: React.CSSProperties }) {
  return (
    <div className="absolute pointer-events-none text-yellow-300 animate-sparkle" style={style}>
      ✦
    </div>
  );
}

export default function GraduationSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const sparkles = Array.from({ length: 20 }, (_, i) => ({
    top: `${(i * 17) % 90}%`,
    left: `${(i * 23) % 90}%`,
    fontSize: `${(i % 3) * 8 + 10}px`,
    animationDelay: `${(i * 0.4) % 3}s`,
    animationDuration: `${2 + (i % 3)}s`,
    opacity: 0.6,
  }));

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FAFAFF 0%, #F5F5FF 50%, #FAFAFF 100%)',
      }}
    >
      {/* Dreamy light rays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute h-[200%] w-px bg-blue-400/20"
            style={{
              top: '-50%',
              left: `${15 + i * 15}%`,
              transform: `rotate(${15 + i * 5}deg)`,
              filter: 'blur(20px)',
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2 }}
          className="text-center mb-24"
        >
          <span className="text-blue-900/20 text-xs tracking-[0.5em] uppercase mb-6 block font-bold">The Journey</span>
          <h2 className="font-script text-7xl md:text-8xl mb-8 text-blue-900/40"
            style={{ textShadow: '0 4px 15px rgba(0,0,0,0.02)' }}
          >
            My Proudest Moment
          </h2>
          <div className="w-20 h-px mx-auto mb-8 bg-blue-900/10" />
        </motion.div>

        {/* Images - 9 and 10 in polaroids */}
        <div className="flex flex-wrap justify-center gap-12 md:gap-24 mb-24">
          {['/images/9.jpeg', '/images/10.jpeg'].map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotate: i === 0 ? -1 : 1 }}
              animate={inView ? { opacity: 1, y: 0, rotate: i === 0 ? -0.5 : 0.5 } : {}}
              transition={{ duration: 1.5, delay: 0.4 + i * 0.3 }}
              className="polaroid-frame"
            >
              <div
                className="relative overflow-hidden"
                style={{
                  width: '280px',
                  height: '380px',
                  border: '1px solid rgba(0,0,0,0.02)',
                }}
              >
                <Image
                  src={src}
                  alt="Salsabil in nurse uniform"
                  fill
                  className="object-cover"
                  sizes="280px"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Arabic Verse - Elegant & Clear */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 2, delay: 1 }}
          className="text-center mb-16"
        >
          <div className="inline-block relative px-12 py-10">
            <div className="absolute inset-0 opacity-5 bg-blue-900 rounded-[30%] scale-x-125 blur-3xl" />
            <p className="font-arabic text-3xl md:text-4xl leading-relaxed text-blue-900/60 mb-4" style={{ direction: 'rtl' }}>
              وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ
            </p>
            <p className="font-arabic text-3xl md:text-4xl leading-relaxed text-blue-900/60" style={{ direction: 'rtl' }}>
              وَأَنَّ سَعْيَهُ سَوْفَ يُرَىٰ
            </p>
          </div>
        </motion.div>

        {/* Emotional message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="text-center max-w-3xl mx-auto space-y-10"
        >
          <p className="font-serif text-2xl text-blue-900/40 font-light italic leading-relaxed">
            Today, I don't only see the most beautiful woman in my life…
          </p>
          <p className="font-serif text-4xl md:text-5xl font-extralight tracking-widest text-blue-900/30 uppercase">
            I see a Nurse.
          </p>
          <p className="font-serif text-2xl text-blue-900/40 font-light italic leading-relaxed">
            A dream that worked hard.<br />
            A heart that chose to heal others.
          </p>
          <div className="w-16 h-px mx-auto my-12 bg-blue-900/10" />
          <p className="font-script text-6xl text-blue-900/40 font-medium">
            I am so proud of you, Salsabil.
          </p>
          <div className="pt-6 space-y-4">
            <p className="font-serif text-xl text-gray-400 font-light italic leading-loose">
              Your effort was never invisible.<br />
              Your late nights, your sacrifices, your patience…
            </p>
            <p className="font-serif text-xl text-blue-900/50 font-medium italic underline decoration-blue-200 underline-offset-8 decoration-1">
              Allah saw it all. And today, the world sees it too.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

export default function FamilySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #F5F5FF 0%, var(--cream) 50%, #F5F5FF 100%)',
      }}
    >
      {/* Soft background washes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full opacity-5 bg-blue-400 blur-3xl animate-pulse" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2 }}
          className="text-center mb-24"
        >
          <span className="text-pink-900/20 text-xs tracking-[0.5em] uppercase mb-6 block font-bold">Gratitude</span>
          <h2 className="font-script text-7xl md:text-8xl mb-8 text-pink-900/40"
            style={{ textShadow: '0 4px 15px rgba(0,0,0,0.02)' }}
          >
            With Love
          </h2>
          <div className="w-16 h-px mx-auto bg-pink-900/10" />
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="max-w-md text-center md:text-left"
          >
            <p className="font-serif text-3xl text-pink-900/40 italic font-light leading-relaxed mb-8">
              And to <span className="font-medium text-pink-900/60 not-italic tracking-wider uppercase text-2xl">Ritej</span>,
            </p>
            <p className="font-serif text-xl text-gray-400 italic font-light leading-loose">
              thank you for being part of the love and strength
              <br />
              behind her smile.
            </p>
            <div className="mt-12 flex items-center justify-center md:justify-start gap-4">
              <div className="w-8 h-px bg-pink-900/10" />
              <span className="font-script text-3xl text-pink-900/30">Thank You</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20, rotate: 2 }}
            animate={inView ? { opacity: 1, x: 0, rotate: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="polaroid-frame"
          >
            <div
              className="relative overflow-hidden"
              style={{
                width: '280px',
                height: '350px',
                border: '1px solid rgba(0,0,0,0.02)',
              }}
            >
              <Image
                src="/images/3.jpeg"
                alt="Family"
                fill
                className="object-cover"
                sizes="280px"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

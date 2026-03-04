'use client';
import { motion } from 'framer-motion';

export default function MusicPlayer() {
  // YouTube Video ID: 2Vv-BfVoq4g (Ed Sheeran - Perfect)
  const videoId = "2Vv-BfVoq4g";

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full bg-[#FFF5E1] py-4 border-b border-pink-100 flex flex-col items-center justify-center space-y-4"
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="text-pink-400 animate-pulse text-xl">♥</span>
        <span className="font-script text-2xl text-pink-900/60 tracking-wider">Our Romantic Soundtrack</span>
        <span className="text-pink-400 animate-pulse text-xl">♥</span>
      </div>
      
      <div className="relative w-[90%] max-w-md aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50 ring-1 ring-pink-100">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}?rel=0&showinfo=0&autohide=1`}
          title="Romantic Music"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="grayscale-[20%] hover:grayscale-0 transition-all duration-700"
        ></iframe>
      </div>
      
      <p className="font-serif text-[10px] uppercase tracking-[0.4em] text-pink-900/40 mb-2">
        Tap play to start the magic
      </p>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-center mt-2 px-4"
      >
        <h2 className="font-amiri text-4xl md:text-5xl text-[#C5A059] drop-shadow-sm leading-relaxed" dir="rtl">
          و لك في القلب مستقر و مقام
        </h2>
      </motion.div>
    </motion.div>
  );
}

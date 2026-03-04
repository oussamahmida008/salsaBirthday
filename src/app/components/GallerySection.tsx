'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

const images = [
  { src: '/images/1.jpeg', alt: 'Memory 1' },
  { src: '/images/2.jpeg', alt: 'Memory 2' },
  { src: '/images/5.jpeg', alt: 'Memory 3' },
  { src: '/images/6.jpeg', alt: 'Memory 4' },
  { src: '/images/7.jpeg', alt: 'Memory 5' },
  { src: '/images/8.jpeg', alt: 'Memory 6' },
  { src: '/images/13.jpeg', alt: 'Memory 7' },
  { src: '/images/14.jpeg', alt: 'Memory 8' },
  { src: '/images/15.jpeg', alt: 'Memory 9' },
  { src: '/images/16.jpeg', alt: 'Memory 10' },
  { src: '/images/AURC9P9F.jpg', alt: 'Memory 11' },
  { src: '/images/CI-y2K24.jpg', alt: 'Memory 12' },
  { src: '/images/LbM-KL4A.jpg', alt: 'Memory 13' },
  { src: '/images/NYti_Kof.jpg', alt: 'Memory 14' },
  { src: '/images/R6yubc5l.jpg', alt: 'Memory 15' },
  { src: '/images/VrRSsIhn.jpg', alt: 'Memory 16' },
  { src: '/images/Wf6NQP_C.jpg', alt: 'Memory 17' },
  { src: '/images/_rK_9pAq.jpg', alt: 'Memory 18' },
  { src: '/images/aMbtBtIg.jpg', alt: 'Memory 19' },
  { src: '/images/jF7mdMwk.jpg', alt: 'Memory 20' },
  { src: '/images/jUTH8GfO.jpg', alt: 'Memory 21' },
  { src: '/images/m4tZ9wx3.jpg', alt: 'Memory 22' },
  { src: '/images/zSSU9PKy.jpg', alt: 'Memory 23' },
  { src: '/images/1.jpeg', alt: 'Memory 24' },
  { src: '/images/2.jpeg', alt: 'Memory 25' },
  { src: '/images/5.jpeg', alt: 'Memory 26' },
];

function GalleryItem({ src, alt, index }: { src: string; alt: string; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, rotate: index % 2 === 0 ? -2 : 2 }}
      animate={inView ? { opacity: 1, y: 0, rotate: index % 2 === 0 ? -1 : 1 } : {}}
      transition={{ duration: 1, delay: index * 0.15, ease: 'easeOut' }}
      whileHover={{ 
        y: -15,
        rotate: 0,
        scale: 1.05,
        transition: { duration: 0.5, ease: 'backOut' }
      }}
      className="gallery-item-v2 polaroid-frame cursor-pointer"
    >
      <div className="relative overflow-hidden bg-gray-50" style={{ width: '180px', height: '180px' }}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition-all duration-1000 group-hover:scale-110"
          sizes="180px"
        />
        <div className="absolute inset-0 bg-pink-200/5 opacity-0 hover:opacity-100 transition-opacity duration-500" />
      </div>
      <div className="mt-4 text-center">
        <p className="font-script text-xl text-pink-900/40 select-none">
          {index + 1}
        </p>
      </div>
    </motion.div>
  );
}

export default function GallerySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-32 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, var(--cream) 0%, #FFF5F7 50%, var(--cream) 100%)' }}
    >
      {/* Soft color washes in background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--blush-deep), transparent)', filter: 'blur(120px)' }} />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--lavender), transparent)', filter: 'blur(120px)' }} />

      <div ref={ref} className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2 }}
          className="text-center mb-24"
        >
          <span className="text-pink-300 text-xs tracking-[0.5em] uppercase mb-6 block font-semibold opacity-70">Cherished Moments</span>
          <h2 className="font-script text-7xl md:text-8xl mb-8 text-pink-900/60"
            style={{ textShadow: '0 4px 15px rgba(0,0,0,0.03)' }}
          >
            Little Memories
          </h2>
          <p className="font-serif text-xl text-gray-400 italic max-w-xl mx-auto leading-relaxed font-light">
            Every snapshot is a heartbeat captured in time.<br />
            Small moments that mean everything to us.
          </p>
        </motion.div>

        {/* Spacious and smaller grid */}
        <div className="flex flex-wrap justify-center gap-12 md:gap-20">
          {images.map((img, i) => (
            <GalleryItem key={i} src={img.src} alt={img.alt} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.5, delay: 1 }}
          className="text-center mt-32"
        >
          <p className="font-script text-4xl text-pink-200 tracking-widest">
            ∞
          </p>
        </motion.div>
      </div>
    </section>
  );
}


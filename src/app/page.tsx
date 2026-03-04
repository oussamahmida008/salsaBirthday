'use client';
import { useEffect } from 'react';
import HeroSection from './components/HeroSection';
import GallerySection from './components/GallerySection';
import GraduationSection from './components/GraduationSection';
import FamilySection from './components/FamilySection';
import FinalSection from './components/FinalSection';
import MusicPlayer from './components/MusicPlayer';
import ScrollProgress from './components/ScrollProgress';
import LoveNotes from './components/LoveNotes';

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <MusicPlayer />
      <ScrollProgress />
      <LoveNotes />
      <HeroSection />
      <GallerySection />
      <GraduationSection />
      <FamilySection />
      <FinalSection />
    </main>
  );
}

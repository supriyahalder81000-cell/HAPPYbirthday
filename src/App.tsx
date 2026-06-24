import React, { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThreeBackground } from './components/ThreeBackground';
import { AudioController } from './components/AudioController';
import { PasswordPortal } from './components/PasswordPortal';
import { Section1_BirthdayReveal } from './components/sections/Section1_BirthdayReveal';
import { Section2_LoveLetter } from './components/sections/Section2_LoveLetter';
import { Section3_OurStory } from './components/sections/Section3_OurStory';
import { Section4_MemoryGallery } from './components/sections/Section4_MemoryGallery';
import { Section5_VideoMessage } from './components/sections/Section5_VideoMessage';
import { Section6_ReasonsILoveYou } from './components/sections/Section6_ReasonsILoveYou';
import { Section7_LongDistance } from './components/sections/Section7_LongDistance';
import { Section8_VoiceMessage } from './components/sections/Section8_VoiceMessage';
import { Section9_FutureDreams } from './components/sections/Section9_FutureDreams';
import { Section10_BirthdayCake } from './components/sections/Section10_BirthdayCake';
import { Section11_TheSurprise } from './components/sections/Section11_TheSurprise';
import { Section12_GrandFinale } from './components/sections/Section12_GrandFinale';
export function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  // Handle scroll to determine current section for background effects
  useEffect(() => {
    if (!isUnlocked || !containerRef.current) return;
    const handleScroll = () => {
      if (!containerRef.current) return;
      const scrollPosition = containerRef.current.scrollTop;
      const windowHeight = window.innerHeight;
      const sectionIndex = Math.round(scrollPosition / windowHeight);
      // Map index to actual section numbers we implemented
      const sectionMap = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
      if (sectionIndex < sectionMap.length) {
        const sec = sectionMap[sectionIndex];
        setCurrentSection(sec);
        try { (window as any).currentSection = sec; } catch (e) {}
      }
    };
    const container = containerRef.current;
    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [isUnlocked]);
  const handleUnlock = () => {
    setIsUnlocked(true);
    // Do not auto-play global music; playback for section audio is handled locally
    try { (window as any).currentSection = 1; } catch (e) {}
    setCurrentSection(1);
  };
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white selection:bg-blue-500/30">
      <ThreeBackground section={currentSection} />

      <AudioController
        isPlaying={isPlaying}
        onToggle={() => setIsPlaying(!isPlaying)} />
      

      <AnimatePresence mode="wait">
        {!isUnlocked ?
        <PasswordPortal key="portal" onUnlock={handleUnlock} /> :

        <motion.div
          key="main-experience"
          ref={containerRef}
          className="absolute inset-0 overflow-y-auto overflow-x-hidden snap-y snap-mandatory hide-scrollbar"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            duration: 2
          }}>
          
            <div className="snap-start w-full h-screen">
              <Section1_BirthdayReveal />
            </div>
            <div className="snap-start w-full h-screen">
              <Section2_LoveLetter />
            </div>
            <div className="snap-start w-full h-screen">
              <Section3_OurStory />
            </div>
            <div className="snap-start w-full h-screen">
              <Section4_MemoryGallery />
            </div>
            <div className="snap-start w-full h-screen">
              <Section5_VideoMessage />
            </div>
            <div className="snap-start w-full h-screen">
              <Section6_ReasonsILoveYou />
            </div>
            <div className="snap-start w-full h-screen">
              <Section7_LongDistance />
            </div>
            <div className="snap-start w-full h-screen">
              <Section8_VoiceMessage />
            </div>
            <div className="snap-start w-full h-screen">
              <Section9_FutureDreams />
            </div>
            <div className="snap-start w-full h-screen">
              <Section10_BirthdayCake />
            </div>
            <div className="snap-start w-full h-screen">
              <Section11_TheSurprise />
            </div>
            <div className="snap-start w-full h-screen">
              <Section12_GrandFinale />
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}
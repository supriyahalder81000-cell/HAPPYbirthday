import React from 'react';
import { motion } from 'framer-motion';
export function Section9_FutureDreams() {
  const dreams = [
  'A house with a big garden',
  'Traveling together on Mountains',
  'Adopting dog and cat',
  'Remote control car racing',
  'A cozy reading nook',
  'A home theater setup',
  'Playing video games'];

  return (
    <motion.div
      className="min-h-screen w-full flex flex-col items-center justify-center relative z-10 px-4 py-20 overflow-hidden"
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      exit={{
        opacity: 0
      }}
      transition={{
        duration: 1.5
      }}>
      
      <h2 className="text-4xl md:text-5xl font-script text-white mb-24 text-center z-20">
        Our Future Dreams
      </h2>

      <div className="relative w-full max-w-4xl h-[60vh]">
        {dreams.map((dream, index) =>
        <motion.div
          key={index}
          className="absolute glass-panel px-8 py-4 rounded-full border border-yellow-500/30 shadow-[0_0_30px_rgba(212,175,55,0.2)]"
          style={{
            left: `${10 + index * 20}%`,
            bottom: '-20%'
          }}
          animate={{
            y: ['0vh', '-100vh'],
            x: [0, Math.sin(index) * 50, 0],
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            delay: index * 4,
            ease: 'linear'
          }}>
          
            <p className="font-script text-xl gold-text whitespace-nowrap">
              {dream}
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>);

}
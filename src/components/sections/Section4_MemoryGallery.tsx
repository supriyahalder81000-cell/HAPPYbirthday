import React, { memo } from 'react';
import { motion } from 'framer-motion';
export function Section4_MemoryGallery() {
  // Placeholders for user's photos
  const memories = [
  {
    id: 1,
    url: '/first.jpeg',
    title: 'Our First Date',
    delay: 0
  },
  {
    id: 2,
    url: '/second.jpeg',
    title: 'OUR LOVE',
    delay: 0.2
  },
  {
    id: 3,
    url: '/third.jpeg',
    title: 'Late Night Calls',
    delay: 0.4
  },
  {
    id: 4,
    url: '/fourth.jpeg',
    title: 'the eye contact',
    delay: 0.6
  }];

  return (
    <motion.div
      className="min-h-screen w-full flex flex-col items-center justify-center relative z-10 px-4 py-24"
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
      
      <motion.h2
        className="text-4xl md:text-5xl font-script text-white mb-16 text-center"
        initial={{
          y: -20,
          opacity: 0
        }}
        animate={{
          y: 0,
          opacity: 1
        }}
        transition={{
          duration: 1
        }}>
        
        A Museum of Us
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-5xl w-full">
        {memories.map((memory, index) =>
        <motion.div
          key={memory.id}
          initial={{
            opacity: 0,
            y: 50
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true,
            margin: '-100px'
          }}
          transition={{
            duration: 1,
            delay: memory.delay
          }}
          className={`relative group ${index % 2 === 0 ? 'md:mt-0' : 'md:mt-24'}`}>
          
            <motion.div
            className="relative aspect-[4/5] rounded-sm overflow-hidden p-2 bg-white/5 backdrop-blur-sm border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-700 group-hover:shadow-[0_0_50px_rgba(255,215,0,0.2)] group-hover:border-yellow-500/30"
            whileHover={{
              scale: 1.02,
              rotateY: index % 2 === 0 ? 2 : -2
            }}>
            
              <div className="w-full h-full relative overflow-hidden rounded-sm">
                <img
                src={memory.url}
                alt={memory.title}
                className="w-full h-full object-cover filter grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              </div>

              <div className="absolute bottom-8 left-8 right-8">
                <p className="font-script text-2xl text-white/90 drop-shadow-md translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {memory.title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>);

}
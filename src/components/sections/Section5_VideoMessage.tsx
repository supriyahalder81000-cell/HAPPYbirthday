import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
export function Section5_VideoMessage() {
  return (
    <motion.div
      className="min-h-screen w-full flex flex-col items-center justify-center relative z-10 px-4 py-20"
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
      
      {/* Fireflies background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) =>
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-yellow-300 rounded-full blur-[1px]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2
          }} />

        )}
      </div>

      <motion.h2
        className="text-4xl md:text-5xl font-script text-white mb-12 text-center"
        initial={{
          y: -20,
          opacity: 0
        }}
        whileInView={{
          y: 0,
          opacity: 1
        }}
        viewport={{
          once: true
        }}>
        
        A Message For You
      </motion.h2>

      <motion.div
      className="relative w-full max-w-3xl aspect-video overflow-hidden"
        initial={{
          scale: 0.9,
          opacity: 0
        }}
        whileInView={{
          scale: 1,
          opacity: 1
        }}
        viewport={{
          once: true
        }}
        transition={{
          duration: 1
        }}>
        
        {/* Video placeholder removed — card left empty for actual video content */}
      </motion.div>
    </motion.div>);

}
import React, { memo } from 'react';
import { motion } from 'framer-motion';
export function Section12_GrandFinale() {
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
        duration: 3
      }}>
      
      {/* Heart Galaxy Overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30 mix-blend-screen"
        initial={{
          scale: 0.5,
          opacity: 0
        }}
        animate={{
          scale: 1,
          opacity: 0.3
        }}
        transition={{
          duration: 5,
          ease: 'easeOut'
        }}>
        
        <svg
          viewBox="0 0 100 100"
          className="w-[80vw] h-[80vw] max-w-3xl max-h-3xl">
          
          <motion.path
            d="M 50 80 C 50 80 10 50 10 30 C 10 15 25 10 35 20 C 50 35 50 35 50 35 C 50 35 50 35 65 20 C 75 10 90 15 90 30 C 90 50 50 80 50 80 Z"
            fill="url(#galaxy-gradient)"
            filter="blur(10px)" />
          
          <defs>
            <radialGradient id="galaxy-gradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="1" />
              <stop offset="50%" stopColor="#1e3a8a" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </motion.div>

      <div className="text-center max-w-3xl relative z-10">
        <motion.div
          initial={{
            y: 50,
            opacity: 0
          }}
          animate={{
            y: 0,
            opacity: 1
          }}
          transition={{
            delay: 2,
            duration: 2
          }}
          className="space-y-8">
          
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-script text-white leading-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            No matter where life takes us...
          </h2>

          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl font-script gold-text leading-tight"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              delay: 5,
              duration: 3
            }}>
            
            You will always be my favorite place to call home.
          </motion.h2>
        </motion.div>
      </div>

      {/* Floating memories around the edges */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) =>
        <motion.div
          key={i}
          className="absolute w-16 h-20 md:w-24 md:h-32 bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          initial={{
            opacity: 0,
            scale: 0,
            rotate: Math.random() * 60 - 30
          }}
          animate={{
            opacity: [0, 0.2, 0],
            scale: [0.5, 1, 0.5],
            y: [0, -50, -100]
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 5
          }} />

        )}
      </div>
    </motion.div>);

}
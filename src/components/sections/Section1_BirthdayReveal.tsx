import React from 'react';
import { motion } from 'framer-motion';
export function Section1_BirthdayReveal() {
  return (
    <motion.div
      className="min-h-screen w-full flex flex-col items-center justify-center relative z-10 px-4"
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
        duration: 2
      }}>
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80 pointer-events-none" />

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
          delay: 1,
          duration: 2,
          ease: 'easeOut'
        }}
        className="text-center">
        
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 gold-text drop-shadow-2xl"
          animate={{
            textShadow: [
            '0px 0px 0px rgba(255,215,0,0)',
            '0px 0px 20px rgba(255,215,0,0.5)',
            '0px 0px 0px rgba(255,215,0,0)']

          }}
          transition={{
            duration: 4,
            repeat: Infinity
          }}>
          
          Happy Birthday Ali
        </motion.h1>

        <motion.h2
          className="text-3xl md:text-5xl font-script text-white/90 italic"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 2.5,
            duration: 2
          }}>
          
          My Love
        </motion.h2>
      </motion.div>

      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 4,
          duration: 1
        }}>
        
        <p className="text-white/50 text-sm tracking-[0.3em] uppercase mb-4 font-light">
          Scroll to continue
        </p>
        <motion.div
          className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent"
          animate={{
            height: ['0rem', '4rem', '0rem'],
            y: [0, 10, 20]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }} />
        
      </motion.div>
    </motion.div>);

}
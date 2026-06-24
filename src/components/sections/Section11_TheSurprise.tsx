import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
export function Section11_TheSurprise() {
  const [revealed, setRevealed] = useState(false);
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
        duration: 2
      }}>
      
      <AnimatePresence mode="wait">
        {!revealed ?
        <motion.div
          key="button"
          className="cursor-pointer group flex flex-col items-center"
          onClick={() => setRevealed(true)}
          initial={{
            opacity: 0,
            scale: 0.8
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          exit={{
            opacity: 0,
            scale: 1.2,
            filter: 'blur(10px)'
          }}
          transition={{
            duration: 1
          }}>
          
            <motion.div
            className="w-32 h-32 rounded-full glass-panel flex items-center justify-center border border-white/20 shadow-[0_0_50px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_80px_rgba(255,255,255,0.3)] transition-all duration-500"
            animate={{
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}>
            
              <span className="font-script text-2xl text-white/80 group-hover:text-white">
                Open
              </span>
            </motion.div>
            <p className="mt-8 text-white/50 tracking-widest uppercase text-sm font-light">
              One last thing...
            </p>
          </motion.div> :

        <motion.div
          key="letter"
          className="max-w-2xl text-center space-y-8"
          initial={{
            opacity: 0,
            y: 50
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 2,
            delay: 0.5
          }}>
          
            <h2 className="text-4xl md:text-5xl font-script gold-text">
              My PICCOLO  Secret
            </h2>
            <div className="glass-panel p-8 md:p-12 rounded-xl border border-white/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent opacity-50" />
              <p className="font-script text-xl md:text-2xl text-white/90 leading-relaxed italic relative z-10">
                "I never knew what true love was until I met you. You are my
                greatest adventure, my safest place, and my favorite dream come
                true. I love you more than words can say so i really wish you a HAPPY BIRTHDY."
              </p>
            </div>
            <p className="text-white/50 tracking-widest uppercase text-sm font-light">
              Scroll to finish
            </p>
          </motion.div>
        }
      </AnimatePresence>
    </motion.div>);

}
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
export function Section6_ReasonsILoveYou() {
  const [activeReason, setActiveReason] = useState<number | null>(null);
  const reasons = [
  "The way you make me feel even when I'm sad sometimes.",
  'Your endless patience and understanding and anger sometimes.',
  "How you look at me like I'm the only person in the world.",
  'Your passion for the things you love.',
  'The way you support my dreams.',
  'Because you are my home.'];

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
      
      <h2 className="text-4xl md:text-5xl font-script text-white mb-16 text-center">
        Reasons I Love You
      </h2>

      <div className="relative w-full max-w-2xl h-96 flex items-center justify-center">
        {/* Abstract Tree Structure */}
        <div className="absolute bottom-0 w-2 h-48 bg-gradient-to-t from-yellow-600/50 to-transparent rounded-full blur-[1px]" />

        {reasons.map((reason, index) => {
          const angle = index / reasons.length * Math.PI * 2;
          const radius = 120;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius - 50;
          return (
            <motion.div
              key={index}
              className="absolute cursor-pointer"
              style={{
                x,
                y
              }}
              initial={{
                scale: 0,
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
                delay: index * 0.2,
                duration: 0.8
              }}
              onClick={() =>
              setActiveReason(activeReason === index ? null : index)
              }>
              
              <motion.div
                animate={{
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3
                }}>
                
                <Heart
                  size={32}
                  className={`transition-colors duration-500 ${activeReason === index ? 'text-red-500 fill-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]' : 'text-blue-400/80 hover:text-blue-300 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]'}`} />
                
              </motion.div>
            </motion.div>);

        })}

        <AnimatePresence>
          {activeReason !== null ? (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
              y: 20
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 0.8,
              y: 20
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-panel p-6 rounded-xl w-64 text-center z-20">
            
              <p className="font-script text-xl text-white/90 italic">
                "{reasons[activeReason]}"
              </p>
            </motion.div>
          ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 rounded-md w-72 text-center z-10 pointer-events-none">
            <p className="font-script text-2xl text-white/70 italic">
              Click the hearts in the middle
            </p>
          </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>);

}
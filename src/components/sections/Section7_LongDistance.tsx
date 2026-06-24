import React from 'react';
import { motion } from 'framer-motion';
export function Section7_LongDistance() {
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
      
      <div className="relative w-64 h-64 md:w-96 md:h-96 mb-16">
        {/* Abstract Earth Representation */}
        <motion.div
          className="absolute inset-0 rounded-full border border-blue-500/30 shadow-[0_0_50px_rgba(59,130,246,0.2)]"
          animate={{
            rotate: 360
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: 'linear'
          }}>
          
          {/* Grid lines */}
          <div className="absolute inset-0 rounded-full border border-white/5 rotate-45" />
          <div className="absolute inset-0 rounded-full border border-white/5 -rotate-45" />
          <div className="absolute inset-0 rounded-full border border-white/5 rotate-90 scale-y-50" />
          <div className="absolute inset-0 rounded-full border border-white/5 scale-x-50" />

          {/* Location 1: Dubai */}
          <motion.div
            className="absolute top-[30%] left-[20%] w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_15px_rgba(250,204,21,1)]"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}>
            
            <span className="absolute -top-6 -left-4 text-xs font-script text-white/80">
              Dubai
            </span>
          </motion.div>

          {/* Location 2: India */}
          <motion.div
            className="absolute bottom-[40%] right-[25%] w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_15px_rgba(250,204,21,1)]"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: 1
            }}>
            
            <span className="absolute -bottom-6 -right-4 text-xs font-script text-white/80">
              India
            </span>
          </motion.div>

          {/* Connecting Thread */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
            <motion.path
              d="M 20 30 Q 50 10 75 60"
              fill="transparent"
              stroke="url(#gold-gradient)"
              strokeWidth="0.5"
              strokeDasharray="100"
              initial={{
                strokeDashoffset: 100
              }}
              animate={{
                strokeDashoffset: 0
              }}
              transition={{
                duration: 3,
                ease: 'easeInOut',
                repeat: Infinity,
                repeatType: 'reverse'
              }} />
            
            <defs>
              <linearGradient
                id="gold-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%">
                
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#fef08a" stopOpacity="1" />
                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Glow behind earth */}
        <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-3xl -z-10" />
      </div>

      <motion.div
        className="text-center space-y-6"
        initial={{
          y: 30,
          opacity: 0
        }}
        whileInView={{
          y: 0,
          opacity: 1
        }}
        viewport={{
          once: true
        }}
        transition={{
          duration: 1.5
        }}>
        
        <h3 className="text-3xl md:text-5xl font-script text-white/90">
          Distance measures miles.
        </h3>
        <h3 className="text-3xl md:text-5xl font-script gold-text">
          Not love.
        </h3>
      </motion.div>
    </motion.div>);

}
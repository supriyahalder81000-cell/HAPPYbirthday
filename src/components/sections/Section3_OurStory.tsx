import React from 'react';
import { motion } from 'framer-motion';
export function Section3_OurStory() {
  const timeline = [
  {
    year: '2025',
    title: 'The First Hello on Rave',
    desc: 'When our worlds collided.'
  },
  {
    year: '2025',
    title: 'The First Call',
    desc: 'Exploring the world together.'
  },
  {
    year: '2026',
    title: 'Our first New year',
    desc: 'Distance means so little when someone means so much.'
  },
  {
    year: '2026',
    title: 'Forever',
    desc: 'Building the love, one day at a time.'
  }];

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
        Our Story
      </h2>

      <div className="relative w-full max-w-4xl">
        {/* Timeline line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-yellow-500/50 to-transparent" />

        <div className="space-y-24">
          {timeline.map((item, index) =>
          <motion.div
            key={item.year}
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
              delay: index * 0.2
            }}
            className={`flex items-center w-full ${index % 2 === 0 ? 'justify-start' : 'justify-end'} relative`}>
            
              <div
              className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
              
                <motion.div
                className="glass-panel p-6 rounded-lg inline-block relative group"
                whileHover={{
                  scale: 1.05
                }}>
                
                  <div className="absolute inset-0 bg-blue-500/5 blur-xl group-hover:bg-blue-500/20 transition-colors" />
                  <h3 className="text-2xl font-script gold-text mb-2">
                    {item.year}
                  </h3>
                  <h4 className="text-xl text-white/90 mb-2">{item.title}</h4>
                  <p className="text-sm text-white/60 font-light">
                    {item.desc}
                  </p>
                </motion.div>
              </div>

              {/* Center node */}
              <motion.div
              className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-yellow-400 rounded-full shadow-[0_0_15px_rgba(250,204,21,0.8)]"
              initial={{
                scale: 0
              }}
              whileInView={{
                scale: 1
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.2 + 0.5
              }} />
            
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>);

}
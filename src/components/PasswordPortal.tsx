import React, { useState } from 'react';
import { content } from '../config/content';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, KeyRound } from 'lucide-react';
interface PasswordPortalProps {
  onUnlock: () => void;
}
export function PasswordPortal({ onUnlock }: PasswordPortalProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  // For the prototype, the password is "forever"
  const CORRECT_PASSWORD = 'lunali';
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase() === CORRECT_PASSWORD) {
      setIsUnlocking(true);
      setTimeout(() => {
        onUnlock();
      }, 2000); // Wait for unlock animation
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
      setPassword('');
    }
  };
  return (
    <motion.div
      className="relative z-10 flex flex-col items-center justify-center min-h-screen w-full px-4"
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      exit={{
        opacity: 0,
        scale: 1.5,
        filter: 'blur(10px)'
      }}
      transition={{
        duration: 1.5
      }}>
      
      <AnimatePresence>
        {!isUnlocking ?
        <motion.div
          key="portal"
          initial={{
            scale: 0.8,
            opacity: 0
          }}
          animate={{
            scale: 1,
            opacity: 1,
            x: error ? [-10, 10, -10, 10, 0] : 0
          }}
          exit={{
            scale: 2,
            opacity: 0,
            filter: 'blur(20px)'
          }}
          transition={{
            duration: error ? 0.4 : 1,
            x: {
              duration: 0.4
            }
          }}
          className="glass-panel p-12 rounded-3xl flex flex-col items-center max-w-md w-full relative overflow-hidden">
          
            {/* Decorative background glow */}
            <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full mix-blend-screen" />

            <motion.div
            animate={{
              y: [0, -10, 0],
              rotateY: [0, 10, -10, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="mb-8 relative">
            
              <Heart
              size={64}
              className="text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.5)]"
              strokeWidth={1.5} />
            
              <div className="absolute inset-0 flex items-center justify-center">
                <Heart
                size={32}
                className="text-blue-200 fill-blue-200/20"
                strokeWidth={1} />
              
              </div>
            </motion.div>

            <h2 className="text-2xl md:text-3xl font-script text-center mb-2 text-white/90">
              Every love story has a key...
            </h2>
            <p className="text-sm text-white/50 mb-2 text-center font-light uppercase tracking-widest">
              Enter the password to begin
            </p>
            <p className="text-xs text-white/60 mb-6 text-center italic">
              {content.riddle}
            </p>

            <form onSubmit={handleSubmit} className="w-full relative z-10">
              <div className="relative flex items-center">
                <KeyRound size={18} className="absolute left-4 text-white/40" />
                <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder=""
                className={`w-full bg-black/40 border ${error ? 'border-red-500/50' : 'border-white/10'} rounded-full py-4 pl-12 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/50 transition-all text-center tracking-widest`} />
              
              </div>
              <button
              type="submit"
              className="w-full mt-6 bg-gradient-to-r from-blue-900/80 to-blue-800/80 hover:from-blue-800 hover:to-blue-700 text-white py-4 rounded-full tracking-[0.2em] text-sm uppercase transition-all duration-300 border border-blue-400/20 hover:border-blue-400/50 shadow-[0_0_20px_rgba(30,58,138,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]">
              
                Unlock
              </button>
            </form>

            {error &&
          <motion.p
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="absolute bottom-4 text-red-400/80 text-sm font-script italic">
            
                Not quite right, my love...
              </motion.p>
          }
          </motion.div> :

        <motion.div
          key="unlocking"
          initial={{
            opacity: 0,
            scale: 0.5
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          className="flex flex-col items-center justify-center">
          
            <motion.div
            animate={{
              scale: [1, 1.2, 10],
              opacity: [1, 1, 0]
            }}
            transition={{
              duration: 2,
              ease: 'easeIn'
            }}
            className="w-32 h-32 rounded-full bg-white shadow-[0_0_100px_rgba(255,255,255,1)] flex items-center justify-center">
            
              <Heart size={48} className="text-blue-500 fill-blue-500" />
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </motion.div>);

}
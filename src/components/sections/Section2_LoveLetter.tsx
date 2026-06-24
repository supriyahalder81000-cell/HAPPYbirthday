import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Mic } from 'lucide-react';
import { content } from '../../config/content';
export function Section2_LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('letterUnlocked') === '1';
    } catch (err) {
      return false;
    }
  });
  const startListening = () => {
    setListening(true);
    const SpeechRecognition =
    (window as any).SpeechRecognition ||
    (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript.toLowerCase().trim();
        const accepted = /i love you|i love u|i luv you/i;
        if (accepted.test(transcript)) {
          setIsOpen(true);
          setUnlocked(true);
        }
        setListening(false);
      };
      recognition.onerror = () => {
        setListening(false);
      };
      recognition.onend = () => {
        setListening(false);
      };
      recognition.start();
    } else {
      // Fallback if not supported
      // If SpeechRecognition isn't available, do not unlock.
      setListening(false);
    }
  };

  // Prevent scrolling and interaction until the letter is unlocked
  useEffect(() => {
    // Do not block page scrolling — keep the envelope locked until speech unlocks it.
    // Removing global scroll/interaction blocking prevents the app from being stuck.
    return () => {};
  }, [unlocked]);

  useEffect(() => {
    if (isOpen) {
      try {
        localStorage.setItem('letterUnlocked', '1');
      } catch (err) {}
      setUnlocked(true);
    }
  }, [isOpen]);

  // Typing reveal state for each paragraph
  const [revealedParagraphs, setRevealedParagraphs] = useState<string[]>(() =>
    content.loveLetter.map(() => '')
  );
  const typingCancelledRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;
    typingCancelledRef.current = false;
    (async () => {
      for (let i = 0; i < content.loveLetter.length; i++) {
        const para = content.loveLetter[i];
        for (let j = 0; j < para.length; j++) {
          if (typingCancelledRef.current) return;
          setRevealedParagraphs((prev) => {
            const copy = [...prev];
            copy[i] = para.slice(0, j + 1);
            return copy;
          });
          // typing speed per character
          // eslint-disable-next-line no-await-in-loop
          await new Promise((r) => setTimeout(r, 28));
        }
        // small pause between paragraphs
        // eslint-disable-next-line no-await-in-loop
        await new Promise((r) => setTimeout(r, 350));
      }
    })();
    return () => {
      typingCancelledRef.current = true;
    };
  }, [isOpen]);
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
      
      <AnimatePresence mode="wait">
        {!isOpen ?
        <motion.div
          key="envelope"
          initial={{
            y: 50,
            opacity: 0
          }}
          animate={{
            y: [0, -15, 0],
            opacity: 1
          }}
          exit={{
            scale: 1.5,
            opacity: 0,
            filter: 'blur(10px)'
          }}
          transition={{
            y: {
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut'
            },
            opacity: {
              duration: 1
            }
          }}
          className="cursor-pointer group flex flex-col items-center"
          onClick={() => startListening()}>
          
            <div className="relative w-64 h-48 bg-gradient-to-br from-[#d4af37] to-[#aa771c] rounded-lg shadow-[0_20px_50px_rgba(212,175,55,0.3)] flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:scale-105">
              {/* Envelope Flap styling */}
              <div className="absolute top-0 left-0 w-full h-full border-t-[96px] border-t-[#fcf6ba] border-l-[128px] border-l-transparent border-r-[128px] border-r-transparent drop-shadow-md origin-top transition-transform duration-700 group-hover:rotate-x-12" />
              <Mail
              size={48}
              className="text-white/80 z-10 drop-shadow-lg"
              strokeWidth={1} />
            
            </div>
            <p className="mt-8 text-white/60 tracking-[0.2em] uppercase text-sm font-light group-hover:text-white transition-colors">
              Tap to open
            </p>
            <motion.button
            onClick={(e) => {
              e.stopPropagation();
              startListening();
            }}
            className="mt-4 glass-panel px-6 py-2 rounded-full flex items-center gap-2 text-white/80 hover:text-white hover:border-blue-400/50 transition-all"
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}>
            
              <Mic
              size={16}
              className={listening ? 'text-red-400 animate-pulse' : ''} />
            
              <span className="text-xs tracking-widest uppercase">
                Say "I love you" to open
              </span>
            </motion.button>
          </motion.div> :

        <motion.div
          key="letter"
          initial={{
            opacity: 0,
            y: 50,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1
          }}
          transition={{
            duration: 1.5,
            ease: 'easeOut'
          }}
          className="w-full max-w-2xl bg-[#fdfbf7] rounded-sm shadow-[0_0_50px_rgba(255,255,255,0.1)] p-8 md:p-16 relative overflow-hidden"
          style={{
            backgroundImage:
            'url("https://www.transparenttextures.com/patterns/cream-paper.png")'
          }}>
          
            {/* Wax seal decoration */}
            <div className="absolute top-8 right-8 w-12 h-12 bg-red-800 rounded-full shadow-inner flex items-center justify-center opacity-80">
              <span className="font-script text-white/50 text-xl">
                {content.recipientName.charAt(0)}
              </span>
            </div>

            <motion.div
            className="font-script text-gray-800 text-xl md:text-2xl leading-relaxed space-y-6"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              delay: 1,
              duration: 2
            }}>
            
              {content.loveLetter.map((paragraph, i) =>
            <p key={i}>{revealedParagraphs[i]}</p>
            )}
              <p className="pt-8 text-right">
                Forever yours,
                <br />
                <span className="text-3xl">{content.yourName}</span>
              </p>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </motion.div>);

}
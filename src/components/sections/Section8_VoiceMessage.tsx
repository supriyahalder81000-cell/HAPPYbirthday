import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mic, Play, Square } from 'lucide-react';
import { content } from '../../config/content';
export function Section8_VoiceMessage() {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const audioRefs = useRef<Record<number, HTMLAudioElement | null>>({});

  const messages = [
    { id: 1, title: 'A Loving Note', src: content.voiceMessageUrl || '/iloveyou.mp3' },
    { id: 2, title: 'A Sweet Memory', src: '/missu.mp3' },
    { id: 3, title: 'A Surprise', src: '/hehe.mp3' },
    { id: 4, title: 'A Little love', src: '/foru.mp3' }
  ];

  const togglePlay = async (idx: number) => {
    const existing = audioRefs.current[idx];
    const src = messages[idx].src;
    if (!existing) {
      const a = new Audio(src);
      a.preload = 'auto';
      a.onended = () => setPlayingIndex(null);
      audioRefs.current[idx] = a;
    }
    // Pause any other playing audio
    if (playingIndex !== null && playingIndex !== idx) {
      try {
        audioRefs.current[playingIndex]?.pause();
        if (audioRefs.current[playingIndex]) audioRefs.current[playingIndex]!.currentTime = 0;
      } catch (e) {}
      setPlayingIndex(null);
    }

    const audio = audioRefs.current[idx]!;
    if (playingIndex === idx) {
      audio.pause();
      audio.currentTime = 0;
      setPlayingIndex(null);
      return;
    }
    try {
      await audio.play();
      setPlayingIndex(idx);
    } catch (err) {
      console.warn('Audio play failed', err);
    }
  };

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
      <h2 className="text-4xl md:text-5xl font-script text-white mb-8 text-center">
        Just To Hear You
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl">
        {messages.map((m, i) => (
        <motion.button
          key={m.id}
          onClick={() => togglePlay(i)}
          whileHover={{ scale: 1.03 }}
          className="relative flex items-center gap-4 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-blue-400/30 shadow-md">

          <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20">
            {playingIndex === i ? <Square size={28} className="text-white/80" /> : <Play size={28} className="text-white/80 ml-1" />}
          </div>

          <div className="flex-1 text-left">
            <div className="font-semibold text-white/90">{m.title}</div>
            <div className="text-xs text-white/50 mt-1">Tap to {playingIndex === i ? 'pause' : 'listen'}</div>
          </div>

          {playingIndex === i && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {[...Array(3)].map((_, k) => (
            <motion.div
              key={k}
              className="absolute w-full h-full rounded-2xl border border-blue-400/40"
              initial={{ scale: 1, opacity: 0.9 }}
              animate={{ scale: 2, opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity, delay: k * 0.5, ease: 'easeOut' }} />
            ))}
          </div>
          )}
        </motion.button>
        ))}
      </div>
    </motion.div>);

}
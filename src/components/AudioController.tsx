import React, { useEffect, useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
interface AudioControllerProps {
  isPlaying: boolean;
  onToggle: () => void;
}
export function AudioController({ isPlaying, onToggle }: AudioControllerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  useEffect(() => {
    // We create a dummy audio element for the prototype.
    // In reality, the user will replace this src with their own song.
    const audio = new Audio(
      'https://cdn.pixabay.com/download/audio/2022/05/16/audio_b8c9103636.mp3?filename=cinematic-time-lapse-115672.mp3'
    );
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying && hasInteracted) {
      audioRef.current.play().catch((e) => console.log('Audio play failed:', e));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, hasInteracted]);
  const handleToggle = () => {
    setHasInteracted(true);
    onToggle();
  };
  return (
    <button
      onClick={handleToggle}
      className="fixed bottom-6 right-6 z-50 p-3 rounded-full glass-panel text-white/80 hover:text-white transition-all duration-300 hover:scale-110"
      aria-label={isPlaying ? 'Mute music' : 'Play music'}>
      
      {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
    </button>);

}
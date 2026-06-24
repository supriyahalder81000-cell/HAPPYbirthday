import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Video } from 'lucide-react';
export function Section10_BirthdayCake() {
  const [isBlown, setIsBlown] = useState(false);
  const [micEnabled, setMicEnabled] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [uploadedAudioUrl, setUploadedAudioUrl] = useState<string | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const bgAudioRef = useRef<HTMLAudioElement | null>(null);
  const playedRef = useRef<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prevFrameRef = useRef<Uint8ClampedArray | null>(null);
  const requestRef = useRef<number>(0);
  const stoppedRef = useRef(false);

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    // Keep the AudioContext alive so we can use it to play the uploaded/fallback
    // audio after the blow is detected. The AudioContext will be closed on
    // component unmount in the cleanup effect below.
    stoppedRef.current = true;
  };

  const playAfterBlow = () => {
    // ensure we only play once per mount (or until explicitly reset)
    if (playedRef.current) {
      console.log('playAfterBlow: already played; skipping');
      return;
    }
    playedRef.current = true;
    // prefer user-uploaded audio; fallback to local public file(s)
    // The project has `public/happy birthday.mp3` at the repo root, so try that.
    const fallbackCandidates = [
      uploadedAudioUrl,
      '/audio/happybirthday.mp3',
      '/audio/happy%20birthday.mp3',
      '/happybirthday.mp3',
      '/happy%20birthday.mp3'
    ].filter(Boolean) as string[];
    const src = fallbackCandidates[0] || '';
    // Intentionally attempt playback here when the candle is blown.
    // App-level routing should prevent audio from playing in unrelated sections.
    console.log('playAfterBlow: src=', src);
    // pause background music while voice plays
    if (bgAudioRef.current) {
      try { bgAudioRef.current.pause(); } catch (e) { console.warn(e); }
    }
    // create the Audio element here; the async IIFE below will decide which src to use
    const audio = new Audio();
    audio.crossOrigin = 'anonymous';
    audio.preload = 'auto';
    (async () => {
      // choose a reachable source from candidates (head request). If none succeed,
      // fall back to the uploaded URL or the known public file name.
      let chosenSrc = '';
      for (const candidate of fallbackCandidates) {
        if (!candidate) continue;
        try {
          const res = await fetch(candidate, { method: 'HEAD' }).catch(() => null);
          if (res && (res.status === 200 || res.status === 0)) {
            chosenSrc = candidate;
            break;
          }
        } catch (e) {}
      }
      audio.src = chosenSrc || uploadedAudioUrl || '/happybirthday.mp3';
      try {
        // If we have an AudioContext from getUserMedia, ensure it's resumed
        if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
          await audioContextRef.current.resume().catch(() => {});
        }
      } catch (e) {
        console.warn('audioContext resume failed', e);
      }

      // If available, route the HTMLAudioElement through the AudioContext
      try {
        if (audioContextRef.current) {
          try {
            const ctx = audioContextRef.current;
            // createMediaElementSource can throw if src is cross-origin without CORS
            const node = ctx.createMediaElementSource(audio);
            node.connect(ctx.destination);
          } catch (err) {
            console.warn('createMediaElementSource failed', err);
          }
        }
      } catch (e) {}

      try {
        await audio.play();
        console.log('voice playback started');
      } catch (err) {
        console.warn('audio.play failed, attempting decode fallback', err);
        // Fallback: fetch and decode via AudioContext (works around some autoplay/CORS issues)
        if (audioContextRef.current) {
          try {
            const resp = await fetch('/happybirthday.mp3');
            const ab = await resp.arrayBuffer();
            const decoded = await audioContextRef.current.decodeAudioData(ab);
            const srcNode = audioContextRef.current.createBufferSource();
            srcNode.buffer = decoded;
            srcNode.connect(audioContextRef.current.destination);
            srcNode.start();
            srcNode.onended = () => {
              if (bgAudioRef.current) {
                try { bgAudioRef.current.currentTime = 0; bgAudioRef.current.play().catch(() => {}); } catch (e) { console.warn(e); }
              }
            };
            return;
          } catch (e) {
            console.error('fallback decode/play failed', e);
          }
        }
      }

      // Log audio element errors for debugging
      audio.onerror = (ev) => {
        console.error('Audio element error', ev, audio.src);
      };

      // resume background when voice ends
      audio.onended = () => {
        if (bgAudioRef.current) {
          try { bgAudioRef.current.currentTime = 0; bgAudioRef.current.play().catch(() => {}); } catch (e) { console.warn(e); }
        }
      };
    })();
  };
  const startMic = async () => {
    // Allow enabling camera/mic regardless of other app state.
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: true
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      const audioContext = new (window.AudioContext ||
      (window as any).webkitAudioContext)();
      audioContextRef.current = audioContext;
      // Ensure AudioContext is running (user gesture should allow this)
      if (audioContext.state === 'suspended') {
        audioContext.resume().catch(() => {});
      }
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);
      setMicEnabled(true);
      setCountdown(3);
      // Start background music now that we have a user gesture
      if (bgAudioRef.current) {
        try { bgAudioRef.current.play().catch(() => {}); } catch (e) {}
      }
      // create an offscreen canvas for simple camera motion detection
      if (!canvasRef.current) {
        const c = document.createElement('canvas');
        canvasRef.current = c;
      }
    } catch (err) {
      console.error('Microphone access denied', err);
      // Fallback if mic fails
      setTimeout(() => setIsBlown(true), 3000);
    }
  };
  useEffect(() => {
    if (countdown === null) return;
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      // Start listening for blow (microphone + simple camera motion heuristic)
      let cameraDetected = false;
      let micDetected = false;

      

      const checkVolume = () => {
        if (!analyserRef.current || isBlown) return;
        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);
        // Calculate average volume
        const sum = dataArray.reduce((a, b) => a + b, 0);
        const average = sum / dataArray.length;
        // If volume is high enough (blowing into mic)
        if (average > 50) {
          micDetected = true;
          setIsBlown(true);
          stopStream();
        } else {
          // debug: log average occasionally
          if (average > 30) console.debug('mic average', average);
          requestRef.current = requestAnimationFrame(checkVolume);
        }
      };

      const checkCameraMotion = () => {
        if (!videoRef.current || !canvasRef.current || isBlown) return;
        const video = videoRef.current;
        const canvas = canvasRef.current;
        const w = Math.min(160, video.videoWidth || 160);
        const h = Math.min(120, video.videoHeight || 120);
        if (w === 0 || h === 0) {
          requestRef.current = requestAnimationFrame(checkCameraMotion);
          return;
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(video, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        // compare to previous frame in a central region
        const prev = prevFrameRef.current;
        let diff = 0;
        let count = 0;
        const startX = Math.floor(w * 0.3);
        const startY = Math.floor(h * 0.45);
        const regionW = Math.floor(w * 0.4);
        const regionH = Math.floor(h * 0.25);
        for (let y = startY; y < startY + regionH; y++) {
          for (let x = startX; x < startX + regionW; x++) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const lum = (r + g + b) / 3;
            if (prev) {
              const pd = prev[(y * w + x)];
              diff += Math.abs(lum - pd);
            }
            count++;
          }
        }
        // store current luma for next frame
        const luma = new Uint8ClampedArray(w * h);
        for (let i = 0, j = 0; i < data.length; i += 4, j++) {
          luma[j] = (data[i] + data[i + 1] + data[i + 2]) / 3;
        }
        prevFrameRef.current = luma;
        const avgDiff = count > 0 ? diff / count : 0;
        // threshold tuned empirically: large motion in mouth/center region
        if (avgDiff > 12) {
          cameraDetected = true;
          setIsBlown(true);
          stopStream();
        } else {
          requestRef.current = requestAnimationFrame(checkCameraMotion);
        }
      };

      // start both checks
      checkVolume();
      checkCameraMotion();
    }
    return () => cancelAnimationFrame(requestRef.current);
  }, [countdown, isBlown]);
  // Play the uploaded/fallback audio only once when candle is blown
  useEffect(() => {
    if (isBlown) {
      // Delay playback until after the flame exit animation completes
      // Flame exit transition duration is 0.5s; use a small buffer for timing.
      setTimeout(() => {
        try {
          playAfterBlow();
        } catch (e) {
          console.error('playAfterBlow effect error', e);
        }
      }, 550);
    }
  }, [isBlown]);
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  // Expose programmatic setters so you can provide the voice file while keeping the input hidden
  useEffect(() => {
    // Programmatic API: supply your MP4/MP3 here. This input is hidden from the UI.
    // Example (browser console):
    // window.setCakeVoiceUrl('https://example.com/my-recording.mp4')
    // or with a File object: window.setCakeVoiceFile(file)
    (window as any).setCakeVoiceFile = (file: File) => {
      if (file) {
        const url = URL.createObjectURL(file);
        setUploadedAudioUrl(url);
      }
    };
    (window as any).setCakeVoiceUrl = (url: string) => {
      setUploadedAudioUrl(url);
    };
    return () => {
      try {
        delete (window as any).setCakeVoiceFile;
        delete (window as any).setCakeVoiceUrl;
      } catch (e) {}
    };
  }, []);

  // Try to autoplay background music (may be blocked until user interaction).
  useEffect(() => {
    if (bgAudioRef.current) {
      bgAudioRef.current.loop = true;
      bgAudioRef.current.preload = 'auto';
      bgAudioRef.current.volume = 0.6;
      bgAudioRef.current.play().catch(() => {
        // autoplay blocked; will start when user interacts (startMic)
      });
    }
  }, []);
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
      
      {micEnabled && !isBlown &&
      <motion.div
        className="absolute top-8 right-8 w-48 h-32 rounded-xl overflow-hidden border border-white/20 shadow-2xl z-50"
        initial={{
          opacity: 0,
          scale: 0.8
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}>
        
          <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover" />
        
        </motion.div>
      }
      {/* Upload user voice message to play after blowing */}
      {/* Hidden file input: not visible in the UI. Use programmatic setter to supply file or URL. */}
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        style={{ display: 'none' }}
        onChange={(e) => {
          const f = e.target.files && e.target.files[0];
          if (f) {
            const url = URL.createObjectURL(f);
            setUploadedAudioUrl(url);
          }
        }} />
      {/* Background music: place your file at public/happy birthday.mp3 (repo root public) */}
      <audio ref={bgAudioRef} src="/happy%20birthday.mp3" style={{ display: 'none' }} />
      <div className="relative w-96 h-96 flex flex-col items-center justify-end mb-16">
        {/* Candle */}
        <div className="w-6 h-32 bg-gradient-to-b from-white to-gray-300 rounded-t-md relative z-10 shadow-lg">
          {/* Flame */}
          <AnimatePresence>
            {!isBlown &&
            <motion.div
              className="absolute -top-16 left-1/2 -translate-x-1/2 w-8 h-16 bg-gradient-to-b from-yellow-200 via-yellow-500 to-red-500 rounded-[50%_50%_20%_20%] blur-[1px]"
              animate={{
                scale: [1, 1.1, 0.9, 1.05, 1],
                rotate: [-2, 2, -1, 3, 0],
                opacity: [0.8, 1, 0.9, 1, 0.8]
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              exit={{
                scale: 0,
                opacity: 0,
                y: -20,
                transition: {
                  duration: 0.5
                }
              }}>
              
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-6 bg-white rounded-full blur-[2px]" />
              </motion.div>
            }
          </AnimatePresence>

          {/* Smoke (after blown) */}
          <AnimatePresence>
            {isBlown &&
            <motion.div
              className="absolute -top-4 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-400 rounded-full blur-md"
              initial={{
                opacity: 0,
                y: 0,
                scale: 1
              }}
              animate={{
                opacity: [0, 0.5, 0],
                y: -100,
                scale: 5
              }}
              transition={{
                duration: 3,
                ease: 'easeOut'
              }} />

            }
          </AnimatePresence>
        </div>

        {/* Cake Base */}
        <div className="w-80 h-40 bg-gradient-to-b from-[#1a1a1a] to-black rounded-xl border-t-4 border-[#d4af37] shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative z-0 flex items-center justify-center">
          <div className="absolute top-0 w-full h-2 bg-[#d4af37]/20 rounded-t-xl" />
          <p className="font-script gold-text text-4xl tracking-widest">
            Happy Birthday
          </p>
        </div>

        {/* Glow */}
        {!isBlown &&
        <motion.div
          className="absolute top-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl -z-10"
          animate={{
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity
          }} />

        }
      </div>

      <div className="text-center h-32">
        {!micEnabled ?
        <motion.button
          onClick={startMic}
          className="glass-panel px-8 py-4 rounded-full flex items-center gap-3 text-white/80 hover:text-white hover:border-blue-400/50 transition-all group"
          whileHover={{
            scale: 1.05
          }}
          whileTap={{
            scale: 0.95
          }}>
          
            <Video className="group-hover:text-blue-400 transition-colors" />
            <span className="font-light tracking-widest uppercase text-sm">
              Enable Camera & Mic to Blow Candle
            </span>
          </motion.button> :
        countdown !== null && countdown > 0 ?
        <motion.div
          key={countdown}
          initial={{
            scale: 2,
            opacity: 0
          }}
          animate={{
            scale: 1,
            opacity: 1
          }}
          exit={{
            scale: 0,
            opacity: 0
          }}
          className="text-8xl font-script gold-text">
          
            {countdown}
          </motion.div> :
        !isBlown ?
        <motion.p
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          className="text-5xl font-script text-white/90 italic">
          
            Make a wish and blow...
          </motion.p> :

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 1
          }}>
          
            <h3 className="text-6xl font-script gold-text mb-4">
              Wish Granted.
            </h3>
            <p className="text-white/60 font-light tracking-widest uppercase text-sm">
              Scroll to finale
            </p>
          </motion.div>
        }
      </div>
    </motion.div>);

}
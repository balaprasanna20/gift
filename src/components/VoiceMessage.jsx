import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VoiceMessage({ title, src, onNext }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasFinished, setHasFinished] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // In a real app, 'src' would point to a valid file.
    // For this mockup, we'll simulate audio playing if src is missing/mock.
    const audio = new Audio(src);
    audioRef.current = audio;
    
    const handleEnded = () => {
      setIsPlaying(false);
      setHasFinished(true);
    };
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
    };
  }, [src]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      audioRef.current?.play().catch(e => {
        console.warn("Audio playback failed, simulating completion for demo purposes.");
        setTimeout(() => setHasFinished(true), 2000);
      });
      setIsPlaying(true);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center text-center p-6 h-screen">
      <h2 className="text-2xl font-serif text-gray-800 mb-12">{title}</h2>
      
      <div className="bg-white p-8 rounded-[3rem] shadow-sm flex flex-col items-center justify-center w-64 h-64 mb-12 relative">
        <button 
          onClick={togglePlay}
          className="w-20 h-20 bg-rose-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-105 transition-transform z-10"
        >
          {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-2" />}
        </button>
        
        {isPlaying && (
          <motion.div 
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-rose-300 rounded-[3rem] -z-10"
          ></motion.div>
        )}
      </div>

      <AnimatePresence>
        {hasFinished && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-4">
            <p className="text-gray-600 italic">"Okay... enough emotional damage. 😂❤️"</p>
            <button 
              onClick={onNext}
              className="bg-gray-900 text-white px-6 py-3 rounded-full font-medium flex items-center gap-2"
            >
              Continue <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

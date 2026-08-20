import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Music, Music2 } from 'lucide-react';
import FloatingHearts from './FloatingHearts';

export default function LandingScreen({ onNext }) {
  const [musicOn, setMusicOn] = useState(false);

  return (
    <div className="flex-1 flex flex-col justify-center items-center text-center p-6 relative overflow-hidden h-screen bg-slate-950">
      
      <FloatingHearts />
      
      <button 
        onClick={() => setMusicOn(!musicOn)}
        className="absolute top-6 right-6 z-20 text-white/70 hover:text-white transition-colors"
      >
        {musicOn ? <Music size={24} /> : <Music2 size={24} className="opacity-50" />}
      </button>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 text-white mt-12 flex flex-col items-center w-full"
      >
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center w-full max-w-7xl mx-auto mb-16 gap-4 md:gap-8 px-4">
          {/* Left Initial */}
          <div className="flex justify-center md:justify-start">
            <span 
              className="text-7xl md:text-[9rem] text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-blue-600 opacity-80 drop-shadow-[0_0_15px_rgba(96,165,250,0.5)] py-6 mt-16"
              style={{ fontFamily: "'Great Vibes', cursive", lineHeight: 'normal' }}
            >
              ND
            </span>
          </div>
          
          {/* Center Text */}
          <div className="flex flex-col items-center justify-center z-10 px-4 md:px-8">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-yellow-100 drop-shadow-lg text-center leading-tight mb-4">
              Wish You A Very <br className="hidden md:block" /> Happy Birthday
            </h1>
            <h2 className="text-2xl md:text-4xl font-light text-white/90 drop-shadow-md text-center tracking-[0.2em]">
              MY LOVE ......
            </h2>
          </div>

          {/* Right Initial */}
          <div className="flex justify-center md:justify-end">
            <span 
              className="text-7xl md:text-[9rem] text-transparent bg-clip-text bg-gradient-to-bl from-yellow-400 to-yellow-600 opacity-80 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)] py-6 mt-16"
              style={{ fontFamily: "'Great Vibes', cursive", lineHeight: 'normal' }}
            >
              LS
            </span>
          </div>
        </div>

        <p className="text-xl font-light mb-12 text-slate-300">I made something special for you.</p>
        
        <p className="text-sm opacity-75 mb-8 italic text-slate-400">No skipping. Trust me. 😌</p>
        
        <button 
          onClick={onNext}
          className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-full font-medium transition-all flex items-center gap-2 mx-auto shadow-2xl mt-4"
        >
          Open Your Surprise <ArrowRight size={20} />
        </button>
      </motion.div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';

export default function SuspenseCountdown({ onNext }) {
  const [phase, setPhase] = useState(0); // 0: intro, 1: 3, 2: 2, 3: 1, 4: outro
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    if (phase > 0 && phase < 4) {
      // 1.2s per number to give the ripple animation time to breathe
      const timer = setTimeout(() => setPhase(p => p + 1), 1200);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const handleStart = () => {
    setIsPulsing(true);
    // Simulate a rapid heartbeat buildup for 1.5s before the countdown starts
    setTimeout(() => {
      setPhase(1);
    }, 1500);
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center text-center p-6 bg-slate-950 h-screen relative overflow-hidden">
      
      {/* Background Ripples for Countdown */}
      <AnimatePresence>
        {phase > 0 && phase < 4 && (
          <motion.div
            key={`ripple-${phase}`}
            initial={{ scale: 0.5, opacity: 0.8, borderWidth: '10px' }}
            animate={{ scale: 4, opacity: 0, borderWidth: '1px' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute w-64 h-64 rounded-full border-rose-500/50 z-0 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {phase === 0 && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            exit={{ opacity: 0, scale: 1.5, filter: 'blur(10px)' }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center z-10"
          >
            <h2 className="text-2xl md:text-4xl font-light mb-16 text-slate-300 tracking-widest drop-shadow-md">
              Press and touch the heart...
            </h2>
            
            <motion.button 
              onClick={handleStart}
              animate={
                isPulsing 
                ? { scale: [1, 1.2, 1, 1.2, 1], transition: { repeat: Infinity, duration: 0.4 } } // Rapid heartbeat
                : { scale: [1, 1.05, 1], transition: { repeat: Infinity, duration: 2 } } // Slow resting heartbeat
              }
              className={`relative group flex items-center justify-center w-32 h-32 md:w-40 md:h-40 rounded-full transition-all duration-500 ${isPulsing ? 'bg-rose-600 shadow-[0_0_50px_rgba(225,29,72,0.8)]' : 'bg-rose-500/10 border border-rose-500/30 hover:bg-rose-500/20 hover:border-rose-500/50 hover:shadow-[0_0_30px_rgba(225,29,72,0.4)]'}`}
            >
              <Heart 
                size={56} 
                className={`transition-all duration-500 ${isPulsing ? 'text-white fill-white' : 'text-rose-400 drop-shadow-md'}`} 
              />
            </motion.button>
          </motion.div>
        )}
        
        {phase > 0 && phase < 4 && (
          <motion.div 
            key={`count-${phase}`}
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: [1.2, 1], opacity: [1, 0.9] }}
            exit={{ scale: 2, opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-[12rem] md:text-[16rem] font-black text-transparent bg-clip-text bg-gradient-to-br from-rose-300 to-rose-600 drop-shadow-[0_0_40px_rgba(225,29,72,0.6)] z-10"
          >
            {4 - phase}
          </motion.div>
        )}

        {phase === 4 && (
          <motion.div 
            key="outro"
            initial={{ opacity: 0, y: 40 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1.2, delay: 0.5 }}
            className="max-w-3xl z-10 px-4"
          >
            <h2 className="text-2xl md:text-4xl font-light mb-10 text-slate-300 leading-relaxed tracking-wide">
              Today isn’t just your birthday…
            </h2>
            <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-pink-400 to-rose-300 drop-shadow-lg leading-tight px-2">
              It’s a day worth celebrating because you exist. ❤️
            </h3>
            <motion.div 
              initial={{ y: '50vh', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 2, ease: "easeOut", delay: 1.5 }}
              className="relative mt-16 mx-auto w-max z-50"
            >
              <button 
                onClick={onNext}
                className="bg-slate-900/50 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-full font-medium transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:-translate-y-1 relative"
              >
                Continue <ArrowRight size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
        
        {/* Name Balloons Pop-up Effect */}
        {phase === 4 && (
          <>
            {['S', 'U', 'N', 'A'].map((letter, i) => (
              <Balloon key={`left-${i}`} letter={letter} side="left" index={i} delay={0.5 + (i * 0.2)} />
            ))}
            {['B', 'A', 'L', 'A'].map((letter, i) => (
              <Balloon key={`right-${i}`} letter={letter} side="right" index={i} delay={0.5 + (i * 0.2)} />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// Balloon Component for Name Reveal
const Balloon = ({ letter, side, index, delay }) => {
  const isLeft = side === 'left';
  
  // Calculate positions: they form a gentle arch on the sides
  const baseLeft = isLeft ? 5 : 75; // percentage
  const xOffset = isLeft ? (index * 6) : (index * 6);
  const leftPos = baseLeft + xOffset;
  
  // Stagger start times significantly so they don't look like a solid wall
  const animationDelay = delay + (index * 1.5);

  const bgGradient = isLeft 
    ? 'linear-gradient(135deg, #fb7185, #e11d48)' // Rose/Pink
    : 'linear-gradient(135deg, #60a5fa, #2563eb)'; // Blue

  const knotColor = isLeft ? 'border-b-rose-600' : 'border-b-blue-600';

  return (
    <motion.div
      initial={{ y: '110vh', opacity: 0 }}
      animate={{ 
        y: '-30vh', 
        x: [0, -20, 20, 0], // gentle sway back and forth
        opacity: [0, 1, 1, 0]
      }}
      transition={{
        y: { duration: 8, repeat: Infinity, ease: "linear", delay: animationDelay },
        opacity: { duration: 8, repeat: Infinity, ease: "linear", delay: animationDelay },
        x: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: animationDelay }
      }}
      className="absolute w-16 h-20 md:w-20 md:h-24 shadow-[inset_-5px_-5px_15px_rgba(0,0,0,0.3),_0_10px_20px_rgba(0,0,0,0.3)] flex items-center justify-center z-20"
      style={{ 
        left: `${leftPos}%`, 
        background: bgGradient,
        borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%' // Classic balloon shape
      }}
    >
      {/* The Letter */}
      <span className="text-2xl md:text-4xl font-black text-white drop-shadow-md" style={{ fontFamily: "'Inter', sans-serif" }}>
        {letter}
      </span>
      
      {/* Balloon reflection highlight */}
      <div className="absolute top-2 left-2 w-4 h-6 rounded-full bg-white/30 blur-[2px] transform rotate-[-45deg]" />

      {/* Balloon Knot */}
      <div className={`absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-transparent ${knotColor}`} />
      
      {/* Balloon String */}
      <div className="absolute top-[100%] left-1/2 w-0.5 h-32 bg-white/20 -translate-x-1/2" />
    </motion.div>
  );
};

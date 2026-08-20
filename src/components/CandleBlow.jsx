import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';

export default function CandleBlow({ onNext }) {
  const [blownOut, setBlownOut] = useState(false);

  const handleBlowOut = () => {
    if (blownOut) return;
    setBlownOut(true);
    
    // Move to next screen after 4.5 seconds of confetti
    setTimeout(() => {
      onNext();
    }, 4500); 
  };

  return (
    <div className="relative min-h-screen bg-[#0a0503] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-900/20 via-black to-black"></div>
      
      {blownOut && <Confetti width={window.innerWidth} height={window.innerHeight} recycle={false} numberOfPieces={300} />}

      <div className="relative z-10 flex flex-col items-center justify-center text-center p-6 w-full max-w-lg">
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <h2 className="text-5xl md:text-6xl font-serif text-orange-100 mb-6 tracking-wide font-light drop-shadow-[0_0_15px_rgba(255,237,213,0.3)]">
            Make a Wish...
          </h2>
          <p className="text-orange-200/70 italic text-xl">
            {blownOut 
               ? "Happy Birthday!" 
               : "Tap the candle to make your wish come true!"}
          </p>
        </motion.div>

        {/* The Candle and Cake graphic */}
        <div 
          className="relative cursor-pointer group" 
          onClick={handleBlowOut}
        >
          
          {/* Flame */}
          <AnimatePresence>
            {!blownOut && (
              <motion.div 
                exit={{ opacity: 0, scale: 0, y: 10 }}
                transition={{ duration: 0.3, ease: "easeIn" }}
                className="absolute -top-20 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center"
              >
                {/* Glow */}
                <motion.div 
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-2 w-32 h-32 bg-orange-500/40 rounded-full blur-[30px]"
                />
                
                {/* Actual Flame - using CSS for classic teardrop shape */}
                <motion.div 
                  animate={{ 
                    rotate: [-3, 3, -1, 2, 0],
                    scale: [1, 1.05, 0.95, 1.02, 1]
                  }}
                  transition={{ duration: 0.15, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-16 bg-gradient-to-t from-orange-500 via-yellow-200 to-white rounded-[50%_50%_50%_50%_/_60%_60%_40%_40%] shadow-[0_0_30px_rgba(255,200,0,1)] z-10"
                  style={{ transformOrigin: "bottom center" }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Smoke when blown out */}
          {blownOut && (
            <motion.div
              initial={{ opacity: 0, y: -20, x: '-50%' }}
              animate={{ opacity: [0, 0.8, 0], y: -150, scale: [1, 2, 3], x: ['-50%', '-30%', '-60%'] }}
              transition={{ duration: 3, ease: "easeOut" }}
              className="absolute -top-16 left-1/2 w-4 h-4 bg-gray-400 rounded-full blur-md z-20"
            />
          )}

          {/* Candle Body */}
          <div className="w-14 h-36 bg-gradient-to-r from-pink-200 via-white to-pink-300 rounded-sm relative z-10 mx-auto shadow-[inset_0_-15px_20px_rgba(0,0,0,0.1),_0_0_20px_rgba(255,255,255,0.1)] border-t-2 border-white/50">
            {/* Candle wick */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-1.5 h-4 bg-gray-800 rounded-t-full"></div>
            
            {/* Spiral Stripes */}
            <div className="absolute inset-0 overflow-hidden rounded-sm opacity-30">
               <div className="w-[150%] h-[150%] absolute -top-[25%] -left-[25%] bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#e11d48_10px,#e11d48_20px)]"></div>
            </div>
          </div>

          {/* Base / Holder */}
          <div className="w-32 h-6 bg-yellow-600/60 rounded-[50%] mt-[-5px] relative z-0 shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-yellow-500/30 backdrop-blur-md"></div>
        </div>

        {/* Action Hint */}
        {!blownOut && (
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 1 }}
             className="mt-16 text-orange-200/50 font-sans tracking-widest uppercase text-sm animate-pulse"
           >
             (Tap the flame)
           </motion.div>
        )}
      </div>
    </div>
  );
}

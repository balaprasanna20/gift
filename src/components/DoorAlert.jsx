import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DoorAlert({ onNext }) {
  const [phase, setPhase] = useState(0);

  return (
    <div className="flex-1 flex flex-col justify-center items-center text-center p-6 h-screen bg-rose-600 text-white">
      <AnimatePresence mode="wait">
        {phase === 0 && (
          <motion.div 
            key="phase0"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0 }}
            className="flex flex-col items-center"
          >
            <h2 className="text-4xl font-bold mb-4">🚨 WAIT…</h2>
            <p className="text-xl mb-12">Someone is at your door. 👀</p>
            <button 
              onClick={() => setPhase(1)}
              className="bg-white text-rose-600 px-8 py-4 rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-xl"
            >
              GO CHECK 😭❤️
            </button>
          </motion.div>
        )}
        
        {phase === 1 && (
          <motion.div 
            key="phase1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center"
          >
            <h2 className="text-3xl font-serif mb-12">Did you get it? 👀</h2>
            <div className="flex gap-4">
              <button 
                onClick={onNext}
                className="bg-white text-rose-600 px-8 py-4 rounded-full font-bold shadow-xl"
              >
                YESSS ❤️
              </button>
              <button 
                onClick={() => alert("I'll wait here... 😌")}
                className="bg-rose-500/50 text-white border border-white/50 px-8 py-4 rounded-full font-bold"
              >
                WAIT… 😭
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

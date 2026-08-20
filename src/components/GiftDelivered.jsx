import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Confetti from 'react-confetti';

export default function GiftDelivered({ onNext }) {
  // We can use a simple window size hook or just set arbitrary sizes since it's responsive.
  const width = window.innerWidth;
  const height = window.innerHeight;

  return (
    <div className="flex-1 flex flex-col justify-center items-center text-center p-6 h-screen bg-brand-cream relative overflow-hidden">
      <Confetti width={width} height={height} recycle={false} numberOfPieces={500} colors={['#F4C2C2', '#FFD1DC', '#FFFDD0', '#E5E7EB']} />
      
      <motion.div 
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", damping: 15, duration: 1.5 }}
        className="text-8xl mb-8"
      >
        🎁
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-4">IT’S HERE! ❤️</h2>
        <p className="text-xl text-gray-600 mb-12">Your birthday surprise has arrived.</p>
        
        <p className="text-gray-500 italic mb-8">But that’s not the last surprise…</p>
        
        <button 
          onClick={onNext}
          className="bg-rose-500 text-white px-8 py-4 rounded-full font-medium shadow-lg hover:bg-rose-600 transition-colors flex items-center gap-2 mx-auto"
        >
          There’s one more thing <ArrowRight size={20} />
        </button>
      </motion.div>
    </div>
  );
}

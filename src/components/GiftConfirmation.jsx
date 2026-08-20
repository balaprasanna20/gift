import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Confetti from 'react-confetti';

export default function GiftConfirmation({ selectedGift, onNext }) {
  const width = window.innerWidth;
  const height = window.innerHeight;

  return (
    <div className="flex-1 flex flex-col justify-center items-center text-center p-6 h-screen bg-brand-cream relative overflow-hidden">
      <Confetti width={width} height={height} recycle={false} numberOfPieces={200} />
      
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="z-10 bg-white p-8 rounded-3xl shadow-xl max-w-sm w-full border border-rose-100"
      >
        <h2 className="text-4xl font-bold text-rose-500 mb-6">Yesss! ❤️</h2>
        <p className="text-xl text-gray-700 mb-4">You chose the {selectedGift.name}!</p>
        
        <img src={selectedGift.image} className="w-32 h-32 object-cover rounded-full mx-auto mb-6 shadow-lg border-4 border-rose-50" alt={selectedGift.name} />
        
        <p className="text-gray-600 italic mb-8">"{selectedGift.message}"</p>
        
        <div className="text-left bg-gray-50 p-4 rounded-xl mb-8 space-y-2 text-sm text-gray-600">
          <p>✓ Gift selected</p>
          <p>✓ Payment handled by me 😌</p>
          <p>⏳ Getting your surprise ready</p>
        </div>
        
        <button 
          onClick={onNext}
          className="w-full bg-rose-500 text-white px-8 py-4 rounded-full font-medium shadow-md hover:bg-rose-600 transition-colors flex items-center justify-center gap-2"
        >
          Continue <ArrowRight size={18} />
        </button>
      </motion.div>
    </div>
  );
}
